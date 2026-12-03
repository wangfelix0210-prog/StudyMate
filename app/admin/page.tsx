import {desc,eq,sql} from 'drizzle-orm';
import {env} from 'cloudflare:workers';
import {requireChatGPTUser} from '../chatgpt-auth';
import {getDb} from '../../db';
import {requests} from '../../db/schema';
import {makeDemoRequests,type DemoRequest} from '../../lib/demo-requests';
import './admin.css';

export const dynamic='force-dynamic';
export const metadata={title:'报名数据后台 | StudyMate',robots:{index:false,follow:false}};
const PAGE_SIZE=50;
type Row=DemoRequest|typeof requests.$inferSelect;

export default async function Admin({searchParams}:{searchParams:Promise<{page?:string;mode?:string;course?:string}>}){
  const user=await requireChatGPTUser('/admin');
  if(!env.STUDYMATE_ADMIN_EMAIL||user.email.toLowerCase()!==env.STUDYMATE_ADMIN_EMAIL.toLowerCase())return <main className="admin-denied"><h1>无权查看报名数据</h1><p>此页面只对 StudyMate 站点所有者开放。请使用站点所有者的 ChatGPT 账号登录。</p><a href="/case-study">返回作品页</a></main>;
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
  return <div className="admin-page"><header className="admin-header"><a href="/case-study">← StudyMate 作品页</a><span>仅站点所有者可查看</span></header><main className="admin-main"><div className="admin-heading"><div><p>STUDYMATE / REQUEST DATA</p><h1>StudyMate 请求后台</h1><span>切换真实数据与 200 条随机生成的演示记录，查看列表与课程分布。</span></div><a className="admin-refresh" href={url(1)}>刷新数据</a></div><nav className="admin-mode" aria-label="数据模式"><a className={!demo?'active':''} href="/admin?mode=real">真实报名 <b>{actualTotal}</b></a><a className={demo?'active':''} href="/admin?mode=demo">演示数据 <b>200</b></a></nav>{demo?<div className="admin-demo-banner"><strong>演示模式 · 全部 200 条均为虚构</strong><span>姓名、邮箱、时间和状态仅用于预览，未写入真实报名数据库，也不能当作项目成果。</span></div>:<div className="admin-real-banner">此页实时读取已成功提交的报名请求。演示数据不会计入这里。</div>}
  <div className="admin-stats"><article><span>{demo?'演示请求':'真实有效请求'}</span><strong>{total}</strong><small>{selectedCourse?`筛选课程 ${selectedCourse}`:demo?'共生成 200 条虚构请求':'成功保存的表单数量'}</small></article><article><span>当前页记录</span><strong>{items.length}</strong><small>每页最多 {PAGE_SIZE} 条</small></article><article><span>涉及课程</span><strong>{byCourse.length}</strong><small>按课程代码汇总</small></article></div><section className="admin-box"><div className="admin-box-heading"><h2>课程分布</h2><p>仅统计提交请求，不代表匹配成功。</p></div>{byCourse.length?<div className="admin-course-list">{byCourse.map(row=><div key={row.course}><strong>{row.course}</strong><span>{row.total} 条</span></div>)}</div>:<p className="admin-empty">尚无真实报名。请在学生页面完成所有必填项并提交，成功后这里会出现记录。</p>}</section><section className="admin-box"><div className="admin-box-heading"><div><h2>请求明细</h2><p>{demo?'演示邮箱均使用 example.invalid，不对应真实学生。':'包含学生联系方式，请勿将真实数据截图公开分享。'}</p></div><form action="/admin" className="admin-filter"><input type="hidden" name="mode" value={demo?'demo':'real'}/><label htmlFor="course-filter">课程筛选</label><select id="course-filter" name="course" defaultValue={selectedCourse}><option value="">所有课程</option>{courseOptions.map(course=><option key={course} value={course}>{course}</option>)}</select><button type="submit">筛选</button></form></div>{items.length?<><div className="admin-table-wrap"><table><thead><tr><th>提交时间</th><th>姓名</th><th>邮箱</th><th>课程</th><th>可用日期</th><th>时间</th><th>学习形式</th><th>地点</th>{demo&&<th>演示状态</th>}<th>编号</th></tr></thead><tbody>{items.map(row=><tr key={row.id}><td>{new Date(row.createdAt).toLocaleString('en-AU',{timeZone:'Australia/Sydney',dateStyle:'medium',timeStyle:'short'})}</td><td>{row.name}</td><td>{row.email}</td><td>{row.course}</td><td>{safeDays(row.days)}</td><td>{row.time}</td><td>{row.style}</td><td>{row.location}</td>{demo&&<td><span className="admin-status">{'status' in row?row.status:'—'}</span></td>}<td>{demo?row.id:'SM-'+row.id.slice(0,8).toUpperCase()}</td></tr>)}</tbody></table></div>{pages>1&&<nav className="admin-pages" aria-label="数据分页">{page>1&&<a href={url(page-1)}>上一页</a>}<span>第 {page} / {pages} 页</span>{page<pages&&<a href={url(page+1)}>下一页</a>}</nav>}</>:<p className="admin-empty">暂无请求。表单提交成功后会显示“Your request is in”和一个 SM- 开头的编号。</p>}</section><p className="admin-footnote">真实网站目前只保存报名请求；真实匹配、聊天、预约、到场和留存尚未接入数据采集。演示记录的状态仅展示后台样式。</p></main></div>;
}

function safeDays(value:string){try{const parsed=JSON.parse(value);return Array.isArray(parsed)?parsed.join(', '):value}catch{return value}}
