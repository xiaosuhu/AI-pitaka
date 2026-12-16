(()=>{
const {STAGES,QS,E,PEOPLE,OVERVIEWS=[]}=window.PITAKA;
const REPO='https://github.com/xiaosuhu/AI-pitaka';
const ASK=`${REPO}/issues/new?template=propose-question.yml`;
const SUGGEST=`${REPO}/issues/new?template=suggest-source.yml`;
const QUEUE=`${REPO}/issues?q=is%3Aissue+label%3Aquestion-proposal`;
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

const $=s=>document.querySelector(s);
const $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const slug=n=>'p-'+n.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const yr=d=>d.slice(0,4);
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const fmt=d=>{const [y,m,dd]=d.split('-');return (dd?(+dd)+' ':'')+(m?MON[+m-1]+' ':'')+y};
const stg=e=>e.stg||QS[e.q].stages;
const sname=id=>STAGES.find(s=>s.id===id).n;
const sidx=id=>STAGES.findIndex(s=>s.id===id)+1;
const byDate=(a,b)=>a.d<b.d?-1:1;
const persons={};E.forEach(e=>e.who.forEach(w=>(persons[w]=persons[w]||[]).push(e)));
const plink=w=>`<a href="#${slug(w)}">${esc(w)}</a>`;
const qlink=q=>`<a class="chip" href="#${q}">${esc(QS[q].short)}</a>`;
const active=k=>QS[k].status==='active';
const activeKeys=()=>Object.keys(QS).filter(active);
const years=[...new Set(E.map(e=>yr(e.d)))].sort();
const qEntries=k=>E.filter(e=>e.q===k);
const stageQs=id=>Object.keys(QS).filter(k=>QS[k].stages.includes(id));
const arrow='<span class="ar" aria-hidden="true">→</span>';

const card=e=>`<article class="ent rv" id="${e.id}">
 <div><div class="d">${fmt(e.d)}</div><div class="ty">${esc(e.type)}</div></div>
 <div><h3><a href="${esc(e.url)}" rel="noopener" target="_blank">${esc(e.t)}</a>${e.ok?'':'<span class="badge un" title="Not yet checked against the original source">Unverified</span>'}</h3>
 <div class="who">${e.who.map(plink).join(', ')} <span class="mute">· ${esc(e.aff)}</span></div>
 <div>${esc(e.c)}</div>
 <dl class="kv"><dt>Evidence</dt><dd>${esc(e.ev)}</dd><dt>Scope</dt><dd>${esc(e.cond)}</dd><dt>Source</dt><dd>${esc(e.src)}</dd><dt>Stage</dt><dd>${stg(e).map(sname).join(', ')} · ${qlink(e.q)}</dd></dl>
 </div></article>`;

const spark=k=>{const l=qEntries(k);const c=years.map(y=>l.filter(e=>yr(e.d)===y).length);const mx=Math.max(1,...c);
 return `<span class="spark" aria-hidden="true">${c.map((n,i)=>`<i style="height:${Math.max(n?18:4,n/mx*100)}%;opacity:${n?1:.2};transition-delay:${i*40}ms"></i>`).join('')}</span>`};

const qcard=(k,i=0)=>{const q=QS[k],n=qEntries(k).length;
 const up=!active(k);
 return `<a class="qc rv ${up?'stub':''}" href="#${k}" style="--d:${i*70}ms">
  <span class="tag" title="${esc(q.stages.map(sname).join(', '))}">${q.stages.length>1?'Stages '+q.stages.map(sidx).join(', '):'Stage '+sidx(q.stages[0])+' · '+esc(sname(q.stages[0]))}</span>
  <h3>${esc(q.title)}</h3>
  <span class="meta"><span>${up?'Coming soon · collecting sources':n+' entries · '+(q.synth?'synthesis drafted':'synthesis to come')}</span>${up?'':spark(k)}</span></a>`};

const views={};

views.home=()=>{
 const ppl=Object.keys(persons).length;
 const title='How is AI <em>changing</em> scientific research?'.split(' ').map((w,i)=>`<span class="w" style="animation-delay:${.08*i}s">${w}</span>`).join(' ');
 return `<section class="hero band"><canvas id="net" aria-hidden="true"></canvas><div class="wrap">
  <p class="eyebrow">AI Pitaka · an evidence base</p>
  <h1>${title}</h1>
  <p class="lede">Sourced viewpoints, organized by the stages of the research lifecycle. Each entry records who said what, with what evidence, under what conditions, and when. The editor’s own judgment is signed separately.</p>
  <div class="btns"><a class="btn p" href="#questions">Browse the questions ${arrow}</a><a class="btn" href="#timeline">Open the timeline ${arrow}</a></div>
  <div class="stats"><div><b data-n="${Object.keys(QS).length}">0</b><span>questions</span></div><div><b data-n="${E.length}">0</b><span>entries</span></div><div><b data-n="${ppl}">0</b><span>people</span></div><div><b data-n="${years.length?(+years[years.length-1]-+years[0]+1):0}">0</b><span>years covered</span></div></div>
 </div></section>
 <section class="band"><div class="wrap">
  <p class="eyebrow rv">The research lifecycle</p>
  <h2 class="rv">Nine stages, one question at a time</h2>
  <p class="lede mute rv">Organized by the Human-Centered AI-CI Research Lifecycle. Every stage has a question. Stages in red are active now; the others are collecting sources. Pick a stage to see its questions.</p>
  <div class="flow"><svg class="wire" viewBox="0 0 1000 12" preserveAspectRatio="none"><line class="track" x1="0" y1="6" x2="1000" y2="6"/><line class="pulse" x1="0" y1="6" x2="1000" y2="6"/></svg>
  <div class="stages">${STAGES.map((s,i)=>{const ks=stageQs(s.id),n=ks.length,a=ks.filter(active).length;return `<a class="stg rv ${a?'has':''}" style="--d:${i*60}ms" href="#questions/${s.id}"><span class="n">${i+1}</span><span class="nm">${esc(s.n)}</span><span class="ct">${a?'Active':n?'Coming soon':'Open'}</span></a>`}).join('')}</div></div>
 </div></section>
 <section class="band alt"><div class="wrap">
  <div style="display:flex;justify-content:space-between;align-items:end;gap:16px;flex-wrap:wrap;margin-bottom:18px"><div><p class="eyebrow rv">Active now</p><h2 class="rv" style="margin:0">Where we are starting</h2></div><a class="btn rv" href="#questions">All questions ${arrow}</a></div>
  <div class="qgrid">${activeKeys().map(qcard).join('')}</div>
  <p class="rv" style="margin-top:18px">${Object.keys(QS).length-activeKeys().length} more questions are collecting sources. <a href="#questions">See all questions</a>.</p>
 </div></section>
 <section class="band"><div class="wrap two">
  <div class="rv"><h2>Shared views across questions</h2><p><a href="#timeline"><b>Timeline</b></a>: every entry from every question on one line, filterable by question.</p><p><a href="#people"><b>People</b></a>: who said what, across questions and over time. For example <a href="#${slug('Rich Sutton')}">Rich Sutton</a> or <a href="#${slug('Sara Hooker')}">Sara Hooker</a>.</p></div>
  <div class="rv" style="--d:.1s"><h2>Have a question?</h2><p>Anyone can propose a question or suggest a source. Proposals go into a public queue; the editor reviews them and adds a few at a time.</p><div class="btns"><a class="btn p" href="${ASK}" target="_blank" rel="noopener">Propose a question ${arrow}</a><a class="btn" href="#contribute">How to contribute</a></div></div>
 </div></section>`;
};

views.questions=(focus)=>{
 return `<section class="band"><div class="wrap">
  <p class="eyebrow">Questions</p><h1>${Object.keys(QS).length} questions, nine stages</h1><p class="chips"><span class="chip b">${activeKeys().length} active</span><span class="chip">${Object.keys(QS).length-activeKeys().length} collecting sources</span></p>
  <p class="lede">Each question is anchored to one or more stages of the research lifecycle and has its own page: a signed synthesis, milestones and sourced entries. Timeline and People draw on all questions at once.</p>
  <div class="btns"><a class="btn p" href="${ASK}" target="_blank" rel="noopener">Propose a question ${arrow}</a><a class="btn" href="${QUEUE}" target="_blank" rel="noopener">See the proposal queue ${arrow}</a></div>
 </div></section>
 <section class="band alt"><div class="wrap">
  ${STAGES.map((s,i)=>{const ks=stageQs(s.id);
   const ov=OVERVIEWS.filter(o=>o.stages[0]===s.id).map(o=>`<div class="ovw rv"><span class="tag">Editor’s overview · Stages ${o.stages.map(sidx).join(', ')}</span><h3>${esc(o.title)}</h3><p>${esc(o.text)}</p><span class="s mute">${o.pending?'To be written':'Signed '+esc(o.by)}</span></div>`).join('');
   return `${ov}<div class="srow" id="st-${s.id}"><div class="stagehead rv ${ks.length?'has':''}"><span class="n">${i+1}</span><h2 style="margin:0">${esc(s.n)}</h2></div>
   <div class="qgrid">${ks.map(qcard).join('')}${!ks.length?`<a class="qc open rv" href="${ASK}" target="_blank" rel="noopener"><span class="tag">Open slot</span><span>No question yet for this stage. Propose one ${arrow}</span></a>`:''}</div></div>`}).join('')}
 </div></section>
 <section class="band"><div class="wrap faq">
  <div class="rv"><h3>How many questions will there be?</h3><p>There is no fixed cap. Every stage has at least one question, some have two. A few are active at a time; the rest collect sources until they are ready. New questions come from reader proposals.</p></div>
  <div class="rv" style="--d:.08s"><h3>Can readers submit questions?</h3><p>Yes. Anyone with a GitHub account can <a href="${ASK}" target="_blank" rel="noopener">propose a question</a>. Proposals are public issues in a queue; the editor decides which ones become question pages.</p></div>
  <div class="rv" style="--d:.16s"><h3>Are Timeline and People per question?</h3><p>No. They are shared across all questions. Use the question filter on the <a href="#timeline">Timeline</a> to narrow it down; a person’s page shows every question they appear under.</p></div>
 </div></section>`;
};

const qview=k=>()=>{
 const q=QS[k],list=qEntries(k).sort(byDate),ms=list.filter(e=>e.m);
 const types=[...new Set(list.map(e=>e.type))];
 const syn=q.synth?`<div class="syn rv"><div class="sig"><span>Editor’s synthesis · signed ${esc(q.synth.by)}</span><span>${esc(fmt(q.synth.date))}${q.synth.draft?' · draft':''}</span></div><ul>${q.synth.pts.map(p=>`<li>${esc(p)}</li>`).join('')}</ul></div>`
  :`<div class="syn pending rv"><div class="sig"><span>Editor’s synthesis</span><span>To be written</span></div><p>A signed synthesis by the editor will go here. Open questions so far:</p><ul>${q.open.map(p=>`<li>${esc(p)}</li>`).join('')}</ul></div>`;
 return `<section class="band"><div class="wrap">
 <p class="crumb"><a href="#questions">Questions</a> / ${esc(q.short)}${active(k)?'':' · <b>Coming soon</b>'}</p>
 <div class="chips">${q.stages.map(s=>`<a class="chip b" href="#questions/${s}">Stage ${sidx(s)} · ${esc(sname(s))}</a>`).join('')}</div>
 <div class="qhead"><div><h1>${esc(q.title)}</h1><p class="lede">${esc(q.intro)}</p>
 ${q.synth?`<h3>Open questions</h3><ul>${q.open.map(p=>`<li>${esc(p)}</li>`).join('')}</ul>`:''}</div>${syn}</div>
 </div></section>
 ${ms.length?`<section class="band" style="padding-top:0"><div class="wrap"><h2>Milestones</h2><div class="ms">${ms.map((e,i)=>`<a class="rv" style="--d:${i*60}ms" href="#${e.id}"><div class="y">${yr(e.d)}</div><div class="t">${esc(e.who[0])}${e.who.length>1?' et al.':''}<br>${esc(e.t)}</div></a>`).join('')}</div></div></section>`:''}
 <section class="band alt"><div class="wrap">
 <h2>Entries <span class="mute">${list.length}</span></h2>
 ${list.length?`<div class="tools"><label for="ft" class="s">Source type</label><select id="ft"><option value="">All</option>${types.map(t=>`<option>${esc(t)}</option>`).join('')}</select><input id="fs" type="search" placeholder="Search names or keywords"></div><div id="list">${list.map(card).join('')}</div>`:`<p>This question is collecting sources; entries will appear here once they have been checked. Know a paper, talk or dataset that belongs here? <a href="${SUGGEST}" target="_blank" rel="noopener">Suggest it</a>.</p>`}
 <p class="s mute" style="margin-top:24px">Know a source that belongs here? <a href="${SUGGEST}" target="_blank" rel="noopener">Suggest it</a>.</p>
 </div></section>`;
};
Object.keys(QS).forEach(k=>views[k]=qview(k));

views.timeline=()=>`<section class="band"><div class="wrap"><p class="eyebrow">Shared across all questions</p><h1>Timeline</h1><p class="lede">All ${E.length} entries by date. Solid red dots are milestones.</p>
 <div class="tools"><label for="tq" class="s">Question</label><select id="tq"><option value="">All questions</option>${Object.entries(QS).filter(([k])=>qEntries(k).length).map(([k,q])=>`<option value="${k}">${esc(q.title)}</option>`).join('')}</select></div>
 <div class="tl" id="tl"><div class="line"><i></i></div>${years.map(y=>`<section class="yg"><div class="yr">${y}</div>`+E.filter(e=>yr(e.d)===y).sort(byDate).map(e=>`<div class="ti ${e.m?'m':''} rv" data-q="${e.q}"><div class="meta">${fmt(e.d)} · ${esc(e.type)} · <a class="q" href="#${e.q}">${esc(QS[e.q].title)}</a>${e.ok?'':' · <span class="badge un">Unverified</span>'}</div><div><a href="#${e.id}"><b>${esc(e.t)}</b></a></div><div class="s">${e.who.map(plink).join(', ')}</div></div>`).join('')+'</section>').join('')}</div>
 </div></section>`;

views.people=()=>{
 const names=Object.keys(persons).sort((a,b)=>persons[b].length-persons[a].length||a.localeCompare(b));
 return `<section class="band"><div class="wrap"><p class="eyebrow">Shared across all questions</p><h1>People</h1><p class="lede">People are tags on entries. Open a person to see what they have said, across questions and over time.</p>
 <input id="pf" type="search" placeholder="Filter names" style="margin:8px 0 18px">
 <div class="ppl">${names.map((n,i)=>`<a class="rv ${persons[n].length>1?'many':''}" style="--d:${Math.min(i,20)*25}ms" href="#${slug(n)}">${esc(n)}<span>${persons[n].length}</span></a>`).join('')}</div></div></section>`;
};

const pview=n=>{
 const list=persons[n].slice().sort(byDate),p=PEOPLE[n]||{};
 const byQ=Object.keys(QS).map(k=>[k,list.filter(e=>e.q===k).length]).filter(x=>x[1]);
 const mx=Math.max(...byQ.map(x=>x[1]));
 const others={};list.forEach(e=>e.who.forEach(w=>{if(w!==n)others[w]=1}));
 return `<section class="band"><div class="wrap phead"><div><p class="crumb"><a href="#people">People</a></p><h1>${esc(n)}</h1>
 <p class="lede">${esc(p.bio||'Bio to come.')}</p><p class="mute">${list.length} ${list.length>1?'entries':'entry'} · ${yr(list[0].d)}–${yr(list[list.length-1].d)}</p></div>
 <div><h3>Appears under</h3><div class="bars rv">${byQ.map(([k,c])=>`<div><a href="#${k}" style="flex:0 0 10em">${esc(QS[k].short)}</a><i style="width:${c/mx*40}%"></i>${c}</div>`).join('')}</div>
 ${Object.keys(others).length?`<h3 style="margin-top:18px">Co-authors</h3><p class="s">${Object.keys(others).map(plink).join(', ')}</p>`:''}</div></div></section>
 <section class="band alt"><div class="wrap"><h2>Viewpoints over time</h2>${list.map(card).join('')}</div></section>`;
};

const YAML=`# entries/q1/si-2025.yaml  (one file per entry)
id: si-2025
date: 2025-06-25            # publication or statement date
question: q1                # question this entry belongs to
stages: [problem-framing]   # research lifecycle stages, one or more
type: preprint              # paper | preprint | book | blog | interview | report | talk
evidence: Blinded review after execution (43 researchers, 100+ hours each)
people:
  - Chenglei Si
  - Tatsunori Hashimoto
  - Diyi Yang
affiliation: Stanford
title: "The Ideation–Execution Gap: Execution Outcomes of LLM-Generated versus Human Research Ideas"
source: arXiv 2506.20803 (ICLR 2026)
url: https://arxiv.org/abs/2506.20803
claim: >-                   # objective paraphrase, no stance label
  After execution, LLM ideas dropped significantly more than human
  ideas on novelty, effectiveness and overall score; the ranking
  flipped on several metrics.
conditions: Limited to NLP prompting methods; executors did not propose the ideas.
milestone: true
verified: true              # false shows an "Unverified" badge
added_by: Frank
added_on: 2026-12-11`;

views.contribute=()=>`<section class="band"><div class="wrap"><p class="eyebrow">Contribute</p><h1>Help build the evidence base</h1>
 <p class="lede">AI Pitaka is edited by one person and open to suggestions from anyone. Everything goes through public GitHub issues, so you can see what has been proposed and what happened to it.</p>
 <div class="ways" style="margin-top:28px">
  <div class="way rv"><span class="num">1</span><h3>Propose a question</h3><p>A question about how AI is changing a stage of research that deserves its own page. It joins the proposal queue for review.</p><a class="btn p" href="${ASK}" target="_blank" rel="noopener">Propose ${arrow}</a></div>
  <div class="way rv" style="--d:.08s"><span class="num">2</span><h3>Suggest a source</h3><p>A paper, talk, interview or post that belongs under an existing question. Include a link; the editor writes the paraphrase and checks it.</p><a class="btn" href="${SUGGEST}" target="_blank" rel="noopener">Suggest ${arrow}</a></div>
  <div class="way rv" style="--d:.16s"><span class="num">3</span><h3>Fix an entry</h3><p>Spotted a wrong date, a broken link or a paraphrase that misstates a source? Open an issue, or send a pull request against <code>data/data.js</code>.</p><a class="btn" href="${REPO}/issues/new" target="_blank" rel="noopener">Report ${arrow}</a></div>
 </div></div></section>
 <section class="band alt"><div class="wrap two">
 <div><h2>Entry template</h2><p>Each viewpoint is one record with these fields. Entries paraphrase sources objectively and carry no support or oppose labels.</p>
 <table><thead><tr><th>Field</th><th>Meaning</th></tr></thead><tbody>
 ${[['date','Publication or statement date; month only is fine'],['question / stages','The question and lifecycle stages it belongs to'],['type','Source type: paper, preprint, blog post, interview and so on'],['evidence','Evidence type: controlled study, benchmark, system demonstration, opinion and so on'],['people','Who said it; generates people pages automatically'],['claim','An objective paraphrase of what was said, with no support or oppose label'],['conditions','The conditions and scope under which it holds, and its limits'],['verified','Whether it has been checked against the original source']].map(r=>`<tr><td><b>${r[0]}</b></td><td>${r[1]}</td></tr>`).join('')}
 </tbody></table></div>
 <div><div class="tools"><button id="cp" type="button">Copy template</button><span id="cpm" class="s mute" aria-live="polite"></span></div><pre id="yaml">${esc(YAML)}</pre><p class="s">See how it renders: <a href="#si-2025">this entry</a>.</p></div>
 </div></section>`;
views.template=views.contribute;
views.about=()=>`<section class="band"><div class="wrap"><p class="eyebrow">About</p><h1>About AI Pitaka</h1>
 <p class="lede">AI Pitaka is a curated evidence base on one question: how is AI actually changing scientific research? It collects what researchers, labs and commentators have said, with the evidence behind each claim, and organizes it by the stage of research it concerns.</p></div></section>
 <section class="band alt"><div class="wrap ways">
  <div class="way rv"><span class="num">01</span><h3>Claims, not headlines</h3><p>Each entry records who said what, when, where, with what kind of evidence, and under what conditions it holds. Sources are paraphrased objectively and carry no support or oppose labels.</p></div>
  <div class="way rv" style="--d:.08s"><span class="num">02</span><h3>Organized by the research lifecycle</h3><p>Questions are anchored to the nine stages of the Human-Centered AI-CI Research Lifecycle, from problem framing to knowledge sharing, so researchers can find what bears on their own work.</p></div>
  <div class="way rv" style="--d:.16s"><span class="num">03</span><h3>Judgment kept separate</h3><p>The editor’s own reading of the evidence appears only in a signed synthesis at the top of each question page. Entries not yet checked against the original source are marked “Unverified”.</p></div>
 </div></section>
 <section class="band"><div class="wrap">
  <p class="eyebrow rv">Where it fits</p><h2 class="rv">Part of a larger research-integrity effort</h2>
  <div class="two" style="margin-top:18px">
   <div class="way rv"><h3>The Human-Centered AI-CI Research Lifecycle handbook</h3><p>The handbook lays out nine stages of computationally intensive research, from problem framing to knowledge sharing, and how to do each one well. AI Pitaka borrows those stages as its map: every question is anchored to a stage, so a researcher reading the handbook can see what the evidence says about how AI is changing that part of the work.</p></div>
   <div class="way rv" style="--d:.08s"><h3>The SATYA audit</h3><p>SATYA audits research for integrity: whether claims are supported by the evidence behind them. AI Pitaka applies the same discipline to the public conversation about AI in science. Each claim is traced to its source, its scope and limits are recorded, and entries stay marked “Unverified” until checked.</p></div>
  </div></div></section>
 <section class="band alt"><div class="wrap two">
  <div class="rv"><h2>Editor</h2><p><b>Frank Hu</b> edits AI Pitaka, selects the questions, writes the paraphrases and signs the syntheses. Readers can <a href="${ASK}" target="_blank" rel="noopener">propose questions</a> and <a href="${SUGGEST}" target="_blank" rel="noopener">suggest sources</a>; every proposal is a public GitHub issue.</p>
  <h2 style="margin-top:28px">The name</h2><p><i>Pitaka</i> is the Pali word for “basket”, used for the three baskets that hold the early Buddhist texts. This is a basket of sourced viewpoints on AI and science.</p></div>
  <div class="rv" style="--d:.08s"><h2>Reuse and corrections</h2><p>Content is shared under <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>: reuse it with credit. The site’s code is MIT licensed and <a href="${REPO}" target="_blank" rel="noopener">on GitHub</a>.</p><p>Found an error? <a href="${REPO}/issues/new" target="_blank" rel="noopener">Open an issue</a> and it will be corrected with a note.</p>
  <p class="mute s">Views expressed on this site are the editor’s own and do not represent the University of Michigan or MIDAS.</p></div>
 </div></section>`;


/* ---------- motion ---------- */
let io;
const reveal=()=>{io&&io.disconnect();
 if(reduce||!('IntersectionObserver' in window)){$$('.rv').forEach(el=>el.classList.add('in'));return}
 io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{rootMargin:'0px 0px -8% 0px',threshold:.05});
 $$('.rv').forEach(el=>io.observe(el))};

const countUp=()=>$$('[data-n]').forEach(el=>{const t=+el.dataset.n;if(reduce){el.textContent=t;return}const t0=performance.now()+900,dur=1400;
 const f=now=>{const p=Math.min(1,Math.max(0,(now-t0)/dur));el.textContent=Math.round(t*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)});

let netStop=null;
const net=()=>{netStop&&netStop();netStop=null;const cv=$('#net');if(!cv||reduce)return;
 const ctx=cv.getContext('2d');let W,H,dpr=Math.min(2,devicePixelRatio||1),raf,mx=-1e3,my=-1e3;
 const N=Math.min(70,E.length*2),pts=[];
 const col=()=>{const t=document.createElement('i');t.style.color='var(--brick)';document.body.appendChild(t);const c=getComputedStyle(t).color;const k=document.createElement('i');k.style.color='var(--ink)';document.body.appendChild(k);const ci=getComputedStyle(k).color;t.remove();k.remove();return [c,ci]};
 let [brick,ink]=col();
 const rgba=(c,a)=>c.replace(/rgb\(([^)]+)\)/,`rgba($1,${a})`);
 const size=()=>{const r=cv.getBoundingClientRect();W=r.width;H=r.height;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0)};
 size();
 for(let i=0;i<N;i++)pts.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25,r:i<E.filter(e=>e.m).length?3.2:1.8,m:i<E.filter(e=>e.m).length});
 const onm=e=>{const r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top};
 const hero=cv.parentElement;hero.addEventListener('pointermove',onm);hero.addEventListener('pointerleave',()=>{mx=my=-1e3});
 addEventListener('resize',size);
 const L=150;
 const draw=()=>{ctx.clearRect(0,0,W,H);
  for(const p of pts){p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
   const dx=p.x-mx,dy=p.y-my,d=Math.hypot(dx,dy);if(d<120){p.x+=dx/d*.8;p.y+=dy/d*.8}}
  for(let i=0;i<N;i++)for(let j=i+1;j<N;j++){const a=pts[i],b=pts[j],d=Math.hypot(a.x-b.x,a.y-b.y);if(d<L){ctx.strokeStyle=rgba(a.m&&b.m?brick:ink,(1-d/L)*(a.m&&b.m?.5:.16));ctx.lineWidth=a.m&&b.m?1.2:.8;ctx.beginPath();ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.stroke()}}
  for(const p of pts){ctx.fillStyle=p.m?brick:rgba(ink,.45);ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,7);ctx.fill()}
  raf=requestAnimationFrame(draw)};
 draw();
 const vis=new IntersectionObserver(([x])=>{cancelAnimationFrame(raf);if(x.isIntersecting)draw()});vis.observe(cv);
 netStop=()=>{cancelAnimationFrame(raf);vis.disconnect();removeEventListener('resize',size)};
};

const tlLine=()=>{const tl=$('#tl');if(!tl)return;const r=tl.getBoundingClientRect();const p=Math.min(1,Math.max(0,(innerHeight*.6-r.top)/r.height));tl.style.setProperty('--p',p);tl.querySelector('.line i').style.transform=`scaleY(${p})`};
const prog=()=>{const h=document.documentElement;const p=h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight);$('#prog').style.transform=`scaleX(${p})`};
addEventListener('scroll',()=>{prog();tlLine()},{passive:true});
document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('.qc');if(!c)return;const r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')});

/* ---------- router ---------- */
const route=()=>{
 let h=decodeURIComponent(location.hash.slice(1))||'home';
 let jump=null,arg=null;
 if(h.includes('/')){[h,arg]=h.split('/')}
 if(!views[h]&&!h.startsWith('p-')){const e=E.find(x=>x.id===h);if(e){jump=e.id;h=e.q}}
 let html;
 if(views[h])html=views[h](arg);
 else if(h.startsWith('p-')){const n=Object.keys(persons).find(x=>slug(x)===h);html=n?pview(n):views.people()}
 else{h='home';html=views.home()}
 const apply=()=>{
  $('#app').innerHTML=html;
  const navKey=h.startsWith('p-')?'people':QS[h]?'questions':h==='template'?'contribute':h;
  $$('#nav a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+navKey));
  document.title=(h==='home'?'':(QS[h]?QS[h].title:h.startsWith('p-')?$('h1').textContent:h[0].toUpperCase()+h.slice(1))+' · ')+'AI Pitaka';
  bind();reveal();countUp();net();tlLine();prog();
  const target=jump||(arg&&'st-'+arg);
  if(target){const el=document.getElementById(target);if(el){if(jump)el.classList.add('hl','in');el.scrollIntoView({block:'start'})}}
  else window.scrollTo(0,0);
 };
 if(document.startViewTransition&&!reduce)document.startViewTransition(apply);else apply();
};

const bind=()=>{
 const ft=$('#ft'),fs=$('#fs');
 if(ft){const f=()=>{const t=ft.value,s=fs.value.trim().toLowerCase();$$('#list .ent').forEach(el=>{const e=E.find(x=>x.id===el.id);const okT=!t||e.type===t;const okS=!s||(e.t+' '+e.who.join(' ')+' '+e.c+' '+e.aff).toLowerCase().includes(s);el.hidden=!(okT&&okS)})};ft.onchange=f;fs.oninput=f}
 const tq=$('#tq');
 if(tq)tq.onchange=()=>{$$('#tl .ti').forEach(el=>el.hidden=!!tq.value&&el.dataset.q!==tq.value);$$('#tl .yg').forEach(g=>g.hidden=![...g.querySelectorAll('.ti')].some(t=>!t.hidden));tlLine()};
 const pf=$('#pf');
 if(pf)pf.oninput=()=>{const s=pf.value.trim().toLowerCase();$$('.ppl a').forEach(a=>a.hidden=!!s&&!a.textContent.toLowerCase().includes(s))};
 const cp=$('#cp');
 if(cp)cp.onclick=async()=>{try{await navigator.clipboard.writeText(YAML);$('#cpm').textContent='Copied'}catch(e){$('#cpm').textContent='Copy failed; select the text instead'}};
};

$('#askbtn').href=ASK;
$('#repo').href=REPO;
addEventListener('hashchange',route);
route();
})();
