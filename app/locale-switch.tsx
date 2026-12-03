'use client';
import {useEffect,useState} from 'react';
import './locale-switch.css';
import extra from './locale-extra.json';

// English is the source language for every public page. The switch changes
// rendered copy only; form values, identifiers and stored records stay stable.
const zh:Record<string,string>={
  ...extra,
  'How it works':'如何使用','Why StudyMate':'为什么选择 StudyMate','FAQs':'常见问题','View case study':'查看项目案例',
  'STARTING AT UNSW · STUDENT PILOT':'UNSW 校园试点','Less studying':'少一点独自学习','alone.':'多一点陪伴。','More getting':'一起更有效地','it done.':'完成目标。',
  'A study partner who gets your course, fits your schedule and helps you show up. Make your next study session a little less solo.':'找到同一课程、时间合适且能互相督促的学习伙伴，让下一次复习不再孤单。',
  'Find my study mate':'寻找学习伙伴','See how it works':'了解流程','Free core matching':'基础匹配免费','Your course. Your pace.':'按你的课程和节奏。',
  'GOOD COMPANY. BETTER STUDY DAYS.':'有人同行，学习更好。','Your next':'下一位','study mate':'学习伙伴','starts here ↗':'从这里开始',
  'A session that fits you':'适合你的学习场次','Illustrative match preview':'匹配预览','Same course':'同一课程','Same free time':'时间重合','Campus or online':'校园或线上','You choose the vibe':'学习方式由你选',
  'LESS SEARCHING':'少花时间寻找','MORE ACCOUNTABILITY':'更多相互督促','BETTER COMPANY':'更合拍的伙伴','YOUR KIND OF STUDY SESSION':'适合你的学习场次',
  '01 / A LITTLE LESS FRICTION':'01 / 轻松开始','From “I should study”':'从“我应该学习”','to “see you there.”':'到“到时见”。','Skip the endless group-chat search.':'不用在群聊里反复寻找。','Start with what actually makes a good match.':'从真正影响匹配的条件开始。',
  'Tell us what fits.':'告诉我们你的偏好。','Your course. Your free time. The way you like to study. Just the details that matter.':'填写课程、空闲时间和学习方式，只需关键条件。','Find common ground.':'找到共同点。','We review pilot requests for compatible partners. You both decide whether to connect.':'试点期间人工查看相容的申请，双方自行决定是否联系。','Make a study date.':'约定学习时间。','Agree on a session, choose a public place or meet online, and give each other a reason to show up.':'约好场次，在公共场所或线上见面，互相督促按时参加。',
  '02 / YOUR STUDY, WITH COMPANY':'02 / 有人一起学习','You bring the goals.':'目标由你制定。','Bring someone along.':'一起完成更容易。','You do not need another crowded chat.':'你不需要再加入一个拥挤的群聊。','You need a study session that works for you.':'你需要适合自己的学习安排。','Find your kind of study mate':'找到合拍的学习伙伴',
  'A reason to show up':'让你愿意按时赴约','Make a plan with someone else and turn “maybe later” into time set aside for studying.':'和别人约定时间，把“之后再学”变成真正安排好的学习。','Company that feels comfortable':'找到舒适的学习方式','Prefer quiet focus, talking things through, or a small group? Start with a shared study style.':'喜欢安静自习、讨论复习还是小组学习？先说清偏好。','Less time finding the right person':'减少反复找人的时间','Match around your course and availability, instead of repeating the same question in every chat.':'按课程和时间筛选，不必在每个群聊里重复发问。',
  '03 / MAKE THE FIRST MOVE':'03 / 开始第一步','Your next session':'下一次学习','doesn’t have to':'不一定要','be':'是','a solo one.':'一个人。','Join the UNSW pilot. Tell us what you need, and help us build a better way to study together.':'加入 UNSW 试点，告诉我们你的需求，一起改进学习伙伴服务。','A small pilot. A thoughtful start.':'小范围试点，认真开始。','Requests are reviewed manually. Matches depend on course and schedule overlap. Submitting a request does not confirm a partner.':'申请由人工查看，匹配取决于课程和时间是否重合；提交申请并不代表已找到伙伴。','Same goals. Better company.':'目标一致，互相陪伴。',
  'FREE PILOT':'免费试点','A few details. A more compatible connection.':'填写几个关键条件，找到更合适的人。','Your first name':'名字','UNSW email':'UNSW 邮箱','Course you want to study':'想学习的课程','When are you usually free?':'通常哪几天有空？','Preferred time window':'具体时间段','Your study style':'学习方式','Where would you like to meet?':'希望在哪里见面？','Select a time window':'选择具体时间段','Select a style':'选择学习方式','Quiet co-study':'安静自习','Discussion & revision':'讨论与复习','Small study group':'小组学习','Campus':'校园','Online':'线上','Either works':'都可以',
  'I agree that the StudyMate team may store my request and use these details to coordinate the pilot. My details will not be displayed publicly.':'我同意 StudyMate 团队保存申请并用于试点匹配协调；我的信息不会公开展示。','Send my matching request':'提交匹配申请','Saving your request…':'正在保存申请…','Free to join. No subscription. No guaranteed match.':'免费加入，无订阅费用；不保证成功匹配。','Choose at least one available day.':'请至少选择一天。',
  'YOU’VE MADE THE FIRST MOVE':'第一步已完成','Your request is in.':'申请已提交。','Your preferences have been saved for the pilot. This is a request, not a confirmed match. No confirmation email has been sent.':'你的偏好已保存。当前只是申请，并非已确认匹配；系统不会发送确认邮件。','Request reference':'申请编号','Submit another request':'再次提交申请',
  'A FEW GOOD QUESTIONS':'常见问题','Before we':'在一起学习前','study together.':'你可能想知道。','Who is StudyMate for?':'StudyMate 适合谁？','The pilot is for UNSW students who want company, accountability or a small group while studying. It is especially useful if you are new to campus or do not have an established study group.':'试点面向希望有人陪伴、互相督促或一起学习的 UNSW 学生，尤其适合刚到校园或尚无固定学习小组的人。','Is it free to find a study partner?':'找学习伙伴要收费吗？','Yes. Core study-partner matching is free. No subscription is required.':'基础匹配免费，无需订阅。','How will matching work?':'如何匹配？','Tell us your course, available days and preferred study style. During the pilot, requests are reviewed manually. A suitable match is not guaranteed, and contact details should only be shared after both students agree.':'填写课程、空闲日期和学习方式。试点期间人工查看申请，无法保证匹配；双方同意后才能分享联系方式。','Can I choose how and where we study?':'可以选择学习方式和地点吗？','Yes. Request quiet co-study, discussion and revision, or a small study group. You and your partner can agree on an online session or a public campus location.':'可以选择安静自习、讨论复习或小组学习，并与伙伴约定线上或校园公共地点。','What happens to my information?':'我的信息会怎样使用？','Your request is stored for the StudyMate pilot and may be reviewed by the project team to coordinate matching. It is not displayed publicly. Please do not include passwords or sensitive personal information.':'申请会为试点保存，项目团队可能查看以协调匹配，不会公开展示；请勿填写密码或敏感个人信息。',
  'Good company. Better study days.':'有人同行，学习更好。','Let’s study together':'一起学习','Project case study':'项目案例','Independent student initiative. Not an official UNSW service.':'独立学生项目，并非 UNSW 官方服务。',
  'Operations dashboard':'运营看板','Live request admin':'真实申请后台','Student website':'学生网页','Demo records':'演示明细',
};
const reverse=new Map(Object.entries(zh).map(([en,translated])=>[translated,en]));
const attributes=['placeholder','title','aria-label'];
export default function LocaleSwitch(){
  const [lang,setLang]=useState<'en'|'zh'>('en');
  useEffect(()=>{
    const initial=localStorage.getItem('studymate-language')==='zh'?'zh':'en';setLang(initial);
    const originals=new WeakMap<Text,{source:string;last:string}>();
    const originalAttrs=new WeakMap<Element,Map<string,{source:string;last:string}>>();
    let active=initial;
    const translate=(source:string)=>{
      const s=source.trim();if(!s)return source;
      let mapped=zh[s];
      if(mapped===undefined&&s.includes(' · '))mapped=s.split(' · ').map(part=>zh[part]||part).join(' · ');
      if(mapped===undefined){
        const patterns:[RegExp,(m:RegExpMatchArray)=>string][]=[
          [/^(\d+) compatible (profile|profiles)$/,(m)=>`${m[1]} 位相容伙伴`],
          [/^(\d+)% fit$/,(m)=>`相容度 ${m[1]}%`],
          [/^Chat with (.+)$/,(m)=>`与 ${m[1]} 聊天`],
          [/^Session with (.+)$/,(m)=>`与 ${m[1]} 的学习场次`],
          [/^(\d+) requests \/ (\d+) visits$/,(m)=>`${m[1]} 次申请 / ${m[2]} 次访问`],
          [/^(\d+) accepted \/ (\d+) requests$/,(m)=>`${m[1]} 次同意 / ${m[2]} 次申请`],
          [/^(\d+) bookings \/ (\d+) accepted matches$/,(m)=>`${m[1]} 次预约 / ${m[2]} 次同意`],
          [/^Step conversion (.+)$/,(m)=>`上一步转化 ${m[1]}`],
          [/^Sample student (\d+)$/,(m)=>`演示学生 ${m[1]}`],
          [/^(\d+) records$/,(m)=>`${m[1]} 条记录`],
          [/^Page (\d+) \/ (\d+)$/,(m)=>`第 ${m[1]} / ${m[2]} 页`],
          [/^Filtered course (.+)$/,(m)=>`筛选课程 ${m[1]}`],
          [/^Preview updated · Sydney time (.+)$/,(m)=>`悉尼时间刷新：${m[1]}`],
          [/^Profile updated for this demo session\.$/,(m)=>'本次演示的资料已更新。'],
          [/^Select a study mate first\.$/,(m)=>'请先选择一位学习伙伴。'],
          [/^Message added to this browser demo\. It was not sent to a real student\.$/,(m)=>'消息仅添加到当前演示，不会发送给真实学生。'],
          [/^Demo request prepared for (.+) at (.+)\. No invitation was sent; a real booking would wait for (.+)'s acceptance\.$/,(m)=>`已为 ${m[1]} ${m[2]} 准备演示申请；没有发送邀请，真实预约仍需 ${m[3]} 同意。`],
        ];
        for(const [regex,fn] of patterns){const m=s.match(regex);if(m){mapped=fn(m);break}}
      }
      return mapped===undefined?source:source.replace(s,mapped);
    };
    const visit=()=>{
      document.documentElement.lang=active==='zh'?'zh-CN':'en';
      const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
      let node:Node|null;
      while((node=walker.nextNode())){
        const t=node as Text;const parent=t.parentElement;
        if(!parent||parent.closest('[data-i18n-ignore],script,style,svg'))continue;
        const old=originals.get(t),current=t.nodeValue||'';
        const source=old&&current===old.last?old.source:(reverse.has(current.trim())?current.replace(current.trim(),reverse.get(current.trim())!):current);
        const next=active==='zh'?translate(source):source;
        originals.set(t,{source,last:next});if(next!==current)t.nodeValue=next;
      }
      document.querySelectorAll('input,textarea,button,select,a').forEach(el=>{
        if(el.closest('[data-i18n-ignore]'))return;
        const saved=originalAttrs.get(el)||new Map<string,{source:string;last:string}>();
        for(const attr of attributes){const current=el.getAttribute(attr);if(current===null)continue;const old=saved.get(attr);const source=old&&current===old.last?old.source:(reverse.get(current)||current);const next=active==='zh'?translate(source):source;saved.set(attr,{source,last:next});if(next!==current)el.setAttribute(attr,next)}
        originalAttrs.set(el,saved);
      });
    };
    let scheduled=false;const schedule=()=>{if(scheduled)return;scheduled=true;queueMicrotask(()=>{scheduled=false;visit()})};
    const observer=new MutationObserver(schedule);observer.observe(document.body,{childList:true,subtree:true,characterData:true});
    const change=(event:Event)=>{const next=(event as CustomEvent<'en'|'zh'>).detail;active=next;localStorage.setItem('studymate-language',next);visit()};
    window.addEventListener('studymate-language-change',change);visit();
    return ()=>{observer.disconnect();window.removeEventListener('studymate-language-change',change)};
  },[]);
  return <button type="button" className="locale-switch" data-i18n-ignore aria-label={lang==='en'?'Switch website to Chinese':'Switch website to English'} onClick={()=>{const next=lang==='en'?'zh':'en';setLang(next);window.dispatchEvent(new CustomEvent('studymate-language-change',{detail:next}))}}>{lang==='en'?'中文':'English'}</button>;
}
