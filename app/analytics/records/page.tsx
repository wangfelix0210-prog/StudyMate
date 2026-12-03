'use client';
import {useMemo,useState} from 'react';
import {ArrowLeft} from 'lucide-react';
import {makeDemoRequests} from '../../../lib/demo-requests';
import '../../showcase.css';
import '../../admin/admin.css';
import './records.css';

const PAGE_SIZE=20;
export default function DemoRecords(){
  const data=useMemo(()=>makeDemoRequests(),[]);
  const [course,setCourse]=useState('全部课程');const [status,setStatus]=useState('全部状态');const [page,setPage]=useState(1);
  const courses=['全部课程',...new Set(data.map(row=>row.course))];
  const statuses=['全部状态','待匹配','已匹配','已预约','已到场'];
  const filtered=data.filter(row=>(course==='全部课程'||row.course===course)&&(status==='全部状态'||row.status===status));
  const pages=Math.max(1,Math.ceil(filtered.length/PAGE_SIZE));const rows=filtered.slice((page-1)*PAGE_SIZE,page*PAGE_SIZE);
  return <div className="admin-page"><header className="admin-header"><a href="/analytics"><ArrowLeft size={15}/> 返回使用看板</a><span>演示记录 · 公开预览</span></header><main className="admin-main"><div className="admin-heading"><div><p>200 FICTIONAL REQUESTS</p><h1>匹配请求明细演示</h1><span>200 条随机生成的虚构记录，用于预览筛选、分页和列表密度。</span></div></div><div className="admin-demo-banner"><strong>全部为演示数据</strong><span>演示邮箱使用 example.invalid。这里没有真实学生信息，记录也没有写入真实报名数据库。</span></div><div className="admin-stats"><article><span>生成记录</span><strong>200</strong><small>虚构样本总数</small></article><article><span>当前筛选结果</span><strong>{filtered.length}</strong><small>符合课程与状态条件</small></article><article><span>当前页</span><strong>{page} / {pages}</strong><small>每页 {PAGE_SIZE} 条</small></article></div><section className="admin-box"><div className="admin-box-heading"><div><h2>演示请求列表</h2><p>点击筛选，查看 200 条记录在后台中的效果。</p></div><div className="admin-filter"><label htmlFor="demo-course">课程</label><select id="demo-course" value={course} onChange={e=>{setCourse(e.target.value);setPage(1)}}>{courses.map(x=><option key={x}>{x}</option>)}</select><label htmlFor="demo-status">状态</label><select id="demo-status" value={status} onChange={e=>{setStatus(e.target.value);setPage(1)}}>{statuses.map(x=><option key={x}>{x}</option>)}</select></div></div><div className="admin-table-wrap"><table><thead><tr><th>编号</th><th>提交时间</th><th>姓名</th><th>邮箱</th><th>课程</th><th>可用日期</th><th>时间</th><th>形式</th><th>地点</th><th>状态</th></tr></thead><tbody>{rows.map(row=><tr key={row.id}><td>{row.id}</td><td>{new Date(row.createdAt).toLocaleString('en-AU',{timeZone:'Australia/Sydney',dateStyle:'medium',timeStyle:'short'})}</td><td>{row.name}</td><td>{row.email}</td><td>{row.course}</td><td>{JSON.parse(row.days).join(', ')}</td><td>{row.time}</td><td>{row.style}</td><td>{row.location}</td><td><span className="admin-status">{row.status}</span></td></tr>)}</tbody></table></div><nav className="admin-pages" aria-label="演示记录分页"><button disabled={page<=1} onClick={()=>setPage(page-1)}>上一页</button><span>第 {page} / {pages} 页</span><button disabled={page>=pages} onClick={()=>setPage(page+1)}>下一页</button></nav></section><p className="admin-footnote">这 200 条仅用于界面演示。<a href="https://github.com/wangfelix0210-prog/StudyMate/blob/main/demo-data/requests.json" target="_blank" rel="noreferrer">查看并修改演示数据源码</a>。真实请求请到<a href="/admin">仅站长可访问的报名后台</a>查看。</p></main></div>;
}
