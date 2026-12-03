import {desc,eq,sql} from 'drizzle-orm';
import {env} from 'cloudflare:workers';
import {requireChatGPTUser} from '../chatgpt-auth';
import {getDb} from '../../db';
import {requests} from '../../db/schema';
import {makeDemoRequests,type DemoRequest} from '../../lib/demo-requests';
import './admin.css';

export const dynamic='force-dynamic';
export const metadata={title:'Request admin | StudyMate',robots:{index:false,follow:false}};
const PAGE_SIZE=50;
type Row=DemoRequest|typeof requests.$inferSelect;

export default async function Admin({searchParams}:{searchParams:Promise<{page?:string;mode?:string;course?:string}>}){
  const user=await requireChatGPTUser('/admin');
  if(!env.STUDYMATE_ADMIN_EMAIL||user.email.toLowerCase()!==env.STUDYMATE_ADMIN_EMAIL.toLowerCase())return <main className="admin-denied"><h1>Request access unavailable</h1><p>Only the StudyMate owner can view submitted requests. Sign in with the owner account.</p><a href="/case-study">Back to case study</a></main>;
  const params=await searchParams;
  const demo=params.mode==='demo';
  const selectedCourse=params.course||'';
  const page=Math.max(1,Math.min(10000,Number.parseInt(params.page||'1',10)||1));
  let items:Row[]=[];let total=0;let actualTotal=0;let byCourse:{course:string;total:number}[]=[];let courseOptions:string[]=[];

  if(demo){
    const all=makeDemoRequests();
    const filtered=selectedCourse?all.filter(row=>row.course===selectedCourse):all;
    total=filtered.length;
    items=filtered.slice((page-1)*PAGE_SIZE,page*PAGE_SIZE);
    courseOptions=[...new Set(all.map(row=>row.course))].sort();
    byCourse=courseOptions.map(course=>({course,total:filtered.filter(row=>row.course===course).length})).filter(row=>row.total>0).sort((a,b)=>b.total-a.total);
    const count=await getDb().select({total:sql<number>`count(*)`}).from(requests);
    actualTotal=Number(count[0]?.total||0);
  }else{
    const db=getDb();
    const [counts,courseCounts,records]=await Promise.all([
      db.select({total:sql<number>`count(*)`}).from(requests),
      db.select({course:requests.course,total:sql<number>`count(*)`}).from(requests).groupBy(requests.course).orderBy(desc(sql`count(*)`)),
      db.select().from(requests).where(selectedCourse?eq(requests.course,selectedCourse):undefined).orderBy(desc(requests.createdAt)).limit(PAGE_SIZE).offset((page-1)*PAGE_SIZE),
    ]);
    actualTotal=Number(counts[0]?.total||0);
    courseOptions=courseCounts.map(row=>row.course);
    byCourse=courseCounts.map(row=>({course:row.course,total:Number(row.total)})).filter(row=>!selectedCourse||row.course===selectedCourse);
    total=selectedCourse?byCourse.reduce((sum,row)=>sum+row.total,0):actualTotal;
    items=records;
  }

  const pages=Math.max(1,Math.ceil(total/PAGE_SIZE));
  const url=(nextPage:number)=>`/admin?mode=${demo?'demo':'real'}&page=${nextPage}${selectedCourse?`&course=${encodeURIComponent(selectedCourse)}`:''}`;
  return <div className="admin-page"><header className="admin-header"><a href="/">← Student website</a><a href="/analytics">Operations dashboard</a><span>Owner access only</span></header><main className="admin-main"><div className="admin-heading"><div><p>STUDYMATE / REQUEST DATA</p><h1>StudyMate request admin</h1><span>Review submitted requests, or preview the list layout with 200 sample records.</span></div><a className="admin-refresh" href={url(1)}>Refresh data</a></div><nav className="admin-mode" aria-label="Data mode"><a className={!demo?'active':''} href="/admin?mode=real">Live requests <b>{actualTotal}</b></a><a className={demo?'active':''} href="/admin?mode=demo">Sample data <b>200</b></a></nav>{demo?<div className="admin-demo-banner"><strong>Sample mode · 200 fictional records</strong><span>Sample records are separate from the live request database.</span></div>:<div className="admin-real-banner">This view reads successfully submitted requests from the live database.</div>}
  <div className="admin-stats"><article><span>{demo?'Sample requests':'Valid live requests'}</span><strong>{total}</strong><small>{selectedCourse?`Filtered course ${selectedCourse}`:demo?'200 sample records':'Successfully saved forms'}</small></article><article><span>Records on this page</span><strong>{items.length}</strong><small>Up to {PAGE_SIZE} records</small></article><article><span>Courses represented</span><strong>{byCourse.length}</strong><small>Grouped by course code</small></article></div><section className="admin-box"><div className="admin-box-heading"><h2>Course distribution</h2><p>Submitted requests only; not confirmed matches.</p></div>{byCourse.length?<div className="admin-course-list">{byCourse.map(row=><div key={row.course}><strong>{row.course}</strong><span>{row.total} records</span></div>)}</div>:<p className="admin-empty">No live requests yet. A successfully submitted student form will appear here.</p>}</section><section className="admin-box"><div className="admin-box-heading"><div><h2>Request details</h2><p>{demo?'Sample emails use example.invalid.':'Contains student contact details. Keep this view private.'}</p></div><form action="/admin" className="admin-filter"><input type="hidden" name="mode" value={demo?'demo':'real'}/><label htmlFor="course-filter">Course filter</label><select id="course-filter" name="course" defaultValue={selectedCourse}><option value="">All courses</option>{courseOptions.map(course=><option key={course} value={course}>{course}</option>)}</select><button type="submit">Filter</button></form></div>{items.length?<><div className="admin-table-wrap"><table><thead><tr><th>Submitted</th><th>Name</th><th>Email</th><th>Course</th><th>Available days</th><th>Time</th><th>Study style</th><th>Location</th>{demo&&<th>Sample status</th>}<th>Reference</th></tr></thead><tbody>{items.map(row=><tr key={row.id}><td>{new Date(row.createdAt).toLocaleString('en-AU',{timeZone:'Australia/Sydney',dateStyle:'medium',timeStyle:'short'})}</td><td>{row.name}</td><td>{row.email}</td><td>{row.course}</td><td>{safeDays(row.days)}</td><td>{row.time}</td><td>{row.style}</td><td>{row.location}</td>{demo&&<td><span className="admin-status">{'status' in row?row.status:'—'}</span></td>}<td>{demo?row.id:'SM-'+row.id.slice(0,8).toUpperCase()}</td></tr>)}</tbody></table></div>{pages>1&&<nav className="admin-pages" aria-label="Pagination">{page>1&&<a href={url(page-1)}>Previous</a>}<span>Page {page} / {pages}</span>{page<pages&&<a href={url(page+1)}>Next</a>}</nav>}</>:<p className="admin-empty">No requests yet. Successful submissions receive an SM- reference.</p>}</section><p className="admin-footnote">The live service currently stores requests. Match, chat, booking, attendance and retention events are not yet collected.</p></main></div>;
}

function safeDays(value:string){try{const parsed=JSON.parse(value);return Array.isArray(parsed)?parsed.join(', '):value}catch{return value}}
