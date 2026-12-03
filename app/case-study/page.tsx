import {ArrowUpRight, BookOpen, CalendarDays, CheckCircle2, ClipboardList, ExternalLink, Mail, ShieldCheck, Users} from 'lucide-react';
import './case.css';

const annualReport = 'https://www.unsw.edu.au/content/dam/pdfs/news/annual-reports/2026-05-unsw-annual-report-2025.pdf';

export const metadata = {
  title: 'StudyMate case study | Jiazheng Wang',
  description: 'A student project case study on defining, building and measuring a study partner matching pilot at UNSW.',
};

export default function CaseStudy() {
  return <div className="case-page">
    <header className="case-header wrap">
      <a href="/" className="brand"><span className="brand-icon"><BookOpen size={22}/></span>StudyMate<span className="brand-dot">.</span></a>
      <nav aria-label="Case study navigation"><a href="#approach">Approach</a><a href="#prototype">Prototype</a><a href="#measurement">Measurement</a><a href="https://github.com/wangfelix0210-prog/StudyMate" target="_blank" rel="noreferrer">Open source</a></nav>
      <a className="case-header-link" href="/">Explore the product <ArrowUpRight size={17}/></a>
    </header>

    <main>
      <section className="case-hero wrap">
        <div className="case-kicker">PRODUCT & GROWTH OPERATIONS · STUDENT PROJECT · 2026</div>
        <h1>Turning a vague campus problem into a <em>testable</em> product.</h1>
        <div className="case-hero-bottom"><p>StudyMate helps UNSW students request a study partner by course, availability and study style. This case study shows the decisions behind the pilot and what still needs to be proven.</p><a href="/" className="button">Explore live prototype <ArrowUpRight size={18}/></a></div>
        <div className="case-facts"><div><span>PROJECT</span><strong>StudyMate</strong></div><div><span>MY CONTRIBUTION</span><strong>User journey, landing page, pilot design</strong></div><div><span>STAGE</span><strong>Working request prototype</strong></div><div><span>TEAM</span><strong>Student team project</strong></div></div>
      </section>

      <section className="case-problem"><div className="wrap case-split"><div><p className="case-label">01 / THE PROBLEM</p><h2>“Find a study group” is too broad to act on.</h2></div><div><p>A new student can join a course chat and still struggle to find someone taking the same course, available at the same time and comfortable with the same way of studying.</p><p>We narrowed the first user to a UNSW student looking for a partner before an exam. The proposed first step is a matching request, not a promise of an instant match.</p><div className="case-context"><strong>Market context ≠ product traction</strong><span>UNSW reported 86,235 students in 2025. That describes the campus opportunity; it is not StudyMate usage or a forecast of customers.</span><a href={annualReport} target="_blank" rel="noreferrer">UNSW Annual Report 2025 <ExternalLink size={14}/></a></div></div></div></section>

      <section className="wrap case-section" id="approach"><div className="case-section-head"><p className="case-label">02 / THE APPROACH</p><h2>Make the next action simple.</h2><p>Each choice in the request flow answers one practical barrier to arranging a session.</p></div><div className="case-grid"><article><BookOpen/><span>01</span><h3>Same course</h3><p>A course code narrows a large student pool to people studying the same material.</p></article><article><CalendarDays/><span>02</span><h3>Overlapping time</h3><p>Day and time preferences make an introduction more likely to turn into a real session.</p></article><article><Users/><span>03</span><h3>Compatible format</h3><p>Quiet co-study, discussion or a small group set expectations before students meet.</p></article></div></section>

      <section className="case-build" id="prototype"><div className="wrap case-build-grid"><div><p className="case-label">03 / WHAT EXISTS</p><h2>A working request flow, built for a manual pilot.</h2><p>The live page explains the value, collects a student's course and preferences, checks required fields, stores a request and returns a reference. The team can then review compatible requests manually.</p><a className="case-outline-link" href="/">Open the student-facing page <ArrowUpRight size={17}/></a></div><div className="case-demo" aria-label="Illustrative preview of the matching request"><div className="case-demo-top"><span>STUDYMATE / REQUEST</span><span className="case-demo-dot"/></div><h3>Find my study mate</h3><div className="case-demo-row"><span>Course</span><strong>COMM1110</strong></div><div className="case-demo-row"><span>Free time</span><strong>Wednesday · Evening</strong></div><div className="case-demo-row"><span>Study style</span><strong>Discussion & revision</strong></div><div className="case-demo-footer"><CheckCircle2 size={20}/> Illustrative input, not a real student or match</div></div></div></section>

      <section className="wrap case-section" id="measurement"><div className="case-section-head"><p className="case-label">04 / PILOT MEASUREMENT</p><h2>Measure the session, not just the click.</h2><p>The pilot plan separates a conversion target from outcomes that have not yet been established.</p></div><div className="case-metrics"><article><ClipboardList/><span>PLANNED TARGET</span><strong>20%</strong><p>Share of eligible landing page visitors who submit a matching request. This is a target, not an observed result.</p></article><article><Users/><span>NEXT MEASURE</span><strong>Attendance</strong><p>Of mutually accepted introductions, how many become a completed study session?</p></article><article><CalendarDays/><span>NEXT MEASURE</span><strong>Repeat use</strong><p>Do students request or attend another session after the first?</p></article></div><div className="case-note"><ShieldCheck size={22}/><p><strong>What is still unverified:</strong> The form checks UNSW email format, but it does not verify inbox ownership. Matching, mutual confirmation, attendance and retention are future pilot steps. This page does not present them as shipped features or proven results.</p></div></section>

      <section className="wrap case-explore" id="explore"><p className="case-label">EXPLORE THE WORK</p><h2>Four ways to inspect the project.</h2><div className="case-explore-grid"><a href="/demo"><span>01 / PRODUCT</span><strong>Interactive student journey</strong><p>Course and time filters, personal profile, demo chat and study booking.</p><b>Try the demo ↗</b></a><a href="/logic"><span>02 / LOGIC</span><strong>Rules and exceptions</strong><p>Matching criteria, priorities, safety decisions and what happens when a match fails.</p><b>Read the logic ↗</b></a><a href="/analytics"><span>03 / MEASUREMENT</span><strong>Operations dashboard</strong><p>Registration, mutual match, booking and retention with clearly marked sample data.</p><b>Open dashboard ↗</b></a><a href="/docs"><span>04 / DOCUMENTS</span><strong>Product brief</strong><p>PRD, alternative solutions, priorities, roadmap and core metrics.</p><b>Read documents ↗</b></a></div></section>
      <section className="case-next"><div className="wrap case-next-grid"><div><p className="case-label">05 / NEXT ITERATION</p><h2>Start with a few courses. Learn what stops a real meetup.</h2></div><div><p>Recruit through selected course groups and student societies. Review whether requests can be paired, ask both students to opt in before sharing contact details, then track attendance and reasons a session did not happen. Only expand after those steps work consistently.</p><p className="case-signoff">Project contribution by Jiazheng Wang · UNSW Sydney</p><a href="/">Explore the student site <Mail size={17}/></a></div></div></section>
    </main>
    <footer className="case-footer wrap"><a href="/">StudyMate student experience</a><a href="https://github.com/wangfelix0210-prog/StudyMate" target="_blank" rel="noreferrer">Fork the source &amp; demo data</a><span>Independent student project. Not an official UNSW service.</span></footer>
  </div>;
}
