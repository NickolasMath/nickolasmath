const topics = [
  { icon: "x²", title: "Number & algebra", lessons: 22, progress: 82, color: "#e7dff8", accent: "#927bd6" },
  { icon: "f", title: "Functions", lessons: 18, progress: 68, color: "#dcedf4", accent: "#67a9ce" },
  { icon: "△", title: "Geometry & trigonometry", lessons: 20, progress: 55, color: "#fbe5d5", accent: "#ee9b62" },
  { icon: "σ", title: "Statistics & probability", lessons: 19, progress: 31, color: "#e1f1e8", accent: "#63b087" },
  { icon: "∫", title: "Calculus", lessons: 25, progress: 16, color: "#f5edca", accent: "#d5af36" }
];

const translations = {
  en: { navOverview:"Overview",navLearn:"Learn",navPractice:"Practice",navReview:"Review",navProgress:"Progress",student:"HL student",saturday:"SATURDAY, 27 JUNE",welcome:"Welcome back, Alex.",welcomeSub:"Let’s make today count.",days:"days",streak:"Current streak",todayFocus:"TODAY’S FOCUS",min:"min",topic3:"TOPIC 3 · GEOMETRY & TRIGONOMETRY",lessonTitle:"Applications of differentiation",lessonDescription:"Build confidence with optimisation problems and connect derivatives to real-world rates of change.",lessons:"lessons",continue:"Continue learning",yourCourse:"YOUR COURSE",courseTitle:"AA HL learning path",viewSyllabus:"View syllabus →",smartReview:"SMART REVIEW",dueReview:"Due for review",reviewText:"Short, targeted questions based on what you’re most likely to forget.",startReview:"Start 15-minute review",thisWeek:"THIS WEEK",consistency:"Consistency",weeklyGoal:"Weekly goal",back:"Back to overview",comingSoon:"This workspace is ready for the next development milestone." },
  zh: { navOverview:"总览",navLearn:"学习",navPractice:"练习",navReview:"复习",navProgress:"进度",student:"HL 学生",saturday:"6 月 27 日，星期六",welcome:"欢迎回来，Alex。",welcomeSub:"让今天的学习更进一步。",days:"天",streak:"连续学习",todayFocus:"今日重点",min:"分钟",topic3:"主题 3 · 几何与三角学",lessonTitle:"微分的应用",lessonDescription:"通过最优化问题建立信心，并将导数与现实中的变化率联系起来。",lessons:"节课",continue:"继续学习",yourCourse:"你的课程",courseTitle:"AA HL 学习路径",viewSyllabus:"查看教学大纲 →",smartReview:"智能复习",dueReview:"待复习内容",reviewText:"根据你最可能遗忘的内容生成简短、有针对性的题目。",startReview:"开始 15 分钟复习",thisWeek:"本周",consistency:"学习规律",weeklyGoal:"每周目标",back:"返回总览",comingSoon:"此学习空间将在下一开发阶段完成。" }
};

const topicNames = { zh:["数与代数","函数","几何与三角学","统计与概率","微积分"], en:topics.map(t=>t.title) };
let language = localStorage.getItem("arc-language") || "en";

function renderTopics(){
  document.querySelector("#topicGrid").innerHTML = topics.map((topic,index)=>`<article class="topic-card" data-page="learn"><div class="topic-icon" style="background:${topic.color};color:${topic.accent}">${topic.icon}</div><h3>${topicNames[language][index]}</h3><p>${topic.lessons} ${translations[language].lessons}</p><div class="mini-progress"><i style="width:${topic.progress}%;background:${topic.accent}"></i></div><footer><span>${topic.progress}%</span><b>→</b></footer></article>`).join("");
  document.querySelectorAll(".topic-card").forEach(card=>card.addEventListener("click",()=>showPage("learn")));
}

function renderWeek(){
  const values=[56,73,34,88,62,78,18], labels=language==="en"?["M","T","W","T","F","S","S"]:["一","二","三","四","五","六","日"];
  document.querySelector("#weekChart").innerHTML=values.map((v,i)=>`<div class="day ${i===5?"current":""}"><div class="bar" style="height:${v}%"></div><small>${labels[i]}</small></div>`).join("");
}

function setLanguage(lang){
  language=lang; localStorage.setItem("arc-language",lang); document.documentElement.lang=lang==="zh"?"zh-CN":"en";
  document.querySelectorAll("[data-i18n]").forEach(el=>{ const value=translations[lang][el.dataset.i18n]; if(value) el.textContent=value; });
  document.querySelector("#languageLabel").textContent=lang==="en"?"English":"中文";
  document.querySelectorAll("[data-lang]").forEach(b=>b.classList.toggle("selected",b.dataset.lang===lang));
  renderTopics(); renderWeek();
  const active=document.querySelector('.nav-item.active')?.dataset.page;
  if(active && active!=="overview") renderWorkspace(active);
}

const modules=[
  ["Sequences & series","Arithmetic, geometric and infinite series","8 lessons","Completed"],
  ["Exponents & logarithms","Laws, equations and change of base","6 lessons","In progress"],
  ["Proof & the binomial theorem","Induction, contradiction and expansion","8 lessons","Not started"],
  ["Complex numbers","Cartesian, polar and De Moivre's theorem","10 lessons","Not started"],
  ["Systems & partial fractions","Linear systems and decomposition","7 lessons","Not started"]
];

const workspaceCopy={
  en:{learn:["LEARNING PATH","Master the syllabus, one idea at a time.","Choose a module to see concise explanations, worked examples and IB-style checks."],practice:["ADAPTIVE PRACTICE","Apply what you know.","One focused question at a time, with immediate feedback and a worked solution."],review:["SMART REVIEW","Strengthen your memory.","These topics are due based on your recent performance and review schedule."],progress:["YOUR PROGRESS","See where you stand.","Track mastery across the complete AA HL syllabus."],check:"Check answer"},
  zh:{learn:["学习路径","逐步掌握完整教学大纲。","选择模块，查看精炼讲解、例题与 IB 风格检测。"],practice:["自适应练习","应用你学到的知识。","每次专注一道题，即时反馈并提供完整解答。"],review:["智能复习","巩固你的记忆。","以下内容根据近期表现和复习计划生成。"],progress:["学习进度","了解当前水平。","追踪整个 AA HL 教学大纲的掌握程度。"],check:"检查答案"}
};

translations.en.navPapers="Past papers";
translations.zh.navPapers="历年真题";
translations.en.navCourse="Course guide";
translations.zh.navCourse="课程介绍";
workspaceCopy.en.papers=["PAST PAPER REVISION","Train under real exam conditions.","Filter papers, run a timed session and record the mistakes worth revisiting."];
workspaceCopy.zh.papers=["历年真题复习","在真实考试条件下训练。","筛选试卷、进行限时训练，并记录值得复习的错误。"];
workspaceCopy.en.course=["ABOUT THE COURSE","Mathematics: Analysis & Approaches HL","A rigorous course for students who enjoy mathematical arguments, generalisation and problem solving."];
workspaceCopy.zh.course=["课程介绍","数学：分析与方法 HL","面向喜爱数学论证、概括与问题解决的学生的严谨课程。"];

const syllabusTopics=[
  {number:"A",title:"Number & algebra",core:"Numbers; sequences and series; financial mathematics; proof; linear algebra; complex numbers.",hl:"The binomial theorem; proof by induction and contradiction; systems of linear equations; complex numbers, the complex plane and De Moivre’s theorem.",units:[
    {title:"Numbers",subunits:["Sets of numbers","Decimal places / significant figures"]},
    {title:"Sequences and series",subunits:["Definition of sequences and series","Arithmetic sequence","Geometric sequence"]},
    {title:"Finance",subunits:["Percentage change","The binomial theorem"]},
    {title:"Proof",subunits:["Deductive proof","Proof by counterexamples","Proof by contradiction","Proof by mathematical induction"]},
    {title:"Linear algebra",subunits:["Systems of linear equations"]},
    {title:"Complex numbers",subunits:["Basic operations of complex numbers","Polynomials over the complex field","The complex plane","De Moivre’s theorem"]}
  ]},
  {number:"B",title:"Functions",core:"Function concepts; domain, range and graphs; inverse and composite functions; asymptotes; transformations; exponential and logarithmic functions.",hl:"Polynomial and rational functions; roots and Vieta’s formulas; partial fractions; polynomial, rational and modulus inequalities.",units:[
    {title:"Basic concepts of functions",subunits:["Definition of functions","Range, domain and graph","Linear and quadratic functions"]},
    {title:"Inverse & composition of functions",subunits:["Composition of functions","Inverse functions"]},
    {title:"Asymptotes & transformations of functions",subunits:["Asymptotes of functions","Transformations of functions","Symmetries of functions"]},
    {title:"Exponential & logarithmic functions",subunits:["Exponential functions","Logarithmic functions","Exponential equations"]},
    {title:"Polynomial & rational functions",subunits:["Polynomial functions","Sum and product of roots (Vieta’s formulas)","Rational functions (partial fractions)"]},
    {title:"Polynomial, rational & modulus inequalities",subunits:["Polynomial inequalities","Rational inequalities","Modulus equations & inequalities"]}
  ]},
  {number:"C",title:"Geometry & trigonometry",core:"Triangles and three-dimensional geometry; trigonometric circle; unit circle; identities; trigonometric equations and functions.",hl:"Inverse trigonometric functions; vectors and vector equations; scalar and vector products; kinematics; planes, intersections and distances.",units:[
    {title:"Triangles & 3D geometry",subunits:["Basic rules of triangles","Three-dimensional geometry","Applications in 3D geometry"]},
    {title:"Trigonometric identities",subunits:["Trigonometric circle","The unit circle","Trigonometric identities"]},
    {title:"Trigonometric equations & functions",subunits:["Trigonometric equations & functions","Inverse trigonometric functions"]},
    {title:"Vectors",subunits:["Vector representation","Vector equations","Scalar product","Vector product","Kinematics"]},
    {title:"Planes",subunits:["Plane representation","Intersections among lines and planes","Distances"]}
  ]},
  {number:"D",title:"Statistics & probability",core:"Statistical concepts; measures of central tendency and spread; frequency tables; regression; probability and conditional probability.",hl:"Discrete and continuous distributions; binomial and normal distributions; permutations and combinations.",units:[
    {title:"Statistics",subunits:["Basic concepts of statistics","Measures of central tendency and spread","Frequency tables","Regression"]},
    {title:"Probability",subunits:["Elementary set theory","Conditional probability","Tree diagrams"]},
    {title:"Distributions",subunits:["Discrete distributions","Binomial distribution","Normal distribution","Continuous distribution"]},
    {title:"Counting",subunits:["Permutations & combinations"]}
  ]},
  {number:"E",title:"Calculus",core:"Limits and derivatives; differentiation rules; function analysis; tangent lines; monotonicity; concavity; optimisation; integration and its applications.",hl:"Implicit differentiation; related rates; L’Hôpital’s rule; advanced integration; differential equations and Maclaurin series.",units:[
    {title:"Differentiation",subunits:["The limit & derivative","Differentiation rules","The chain rule","More derivatives","Implicit differentiation","Related rates","L’Hôpital’s rule"]},
    {title:"Function analysis using differentiation",subunits:["Tangent lines","Monotonicity","Concavity","Graph of the derivative","Optimisation","Continuity and differentiability"]},
    {title:"Integration",subunits:["The indefinite integral","Integration by substitution","The definite integral","More integrals","Integration by substitution","Integration by parts"]},
    {title:"Applications of integration",subunits:["Areas & volumes formed by curves","Differential equations","Maclaurin series"]}
  ]}
];

const papers=[
  {year:2025,session:"May",paper:"Paper 1",time:120,marks:110,status:"new"},
  {year:2025,session:"May",paper:"Paper 2",time:120,marks:110,status:"new"},
  {year:2024,session:"November",paper:"Paper 1",time:120,marks:110,status:"review",score:68},
  {year:2024,session:"May",paper:"Paper 2",time:120,marks:110,status:"done",score:74},
  {year:2023,session:"November",paper:"Paper 3",time:60,marks:55,status:"done",score:71},
  {year:2023,session:"May",paper:"Paper 1",time:120,marks:110,status:"done",score:62}
];

function workspaceHeader(page,extra=""){
  const c=workspaceCopy[language][page];
  return `<div class="workspace-header"><div><p class="eyebrow">${c[0]}</p><h1>${c[1]}</h1><p>${c[2]}</p></div>${extra}</div>`;
}

function renderUnit(topic,unit,index){
  const code=`${topic.number}${index+1}`;
  if(typeof unit==='string') return `<button class="unit-button"><span>${code}</span>${unit}<b>→</b></button>`;
  return `<details class="unit-module"><summary><span>${code}</span><strong>${unit.title}</strong><b>＋</b></summary><div class="subunit-list">${unit.subunits.map((subunit,subIndex)=>`<button><span>${code}.${subIndex+1}</span><strong>${subunit}</strong><b>→</b></button>`).join('')}</div></details>`;
}

function renderWorkspace(page){
  const el=document.querySelector('#workspaceContent');
  if(page==='course') el.innerHTML=workspaceHeader(page,'<div class="stat-chip">First assessment 2021</div>')+`<section class="course-hero"><div><p class="eyebrow">COURSE PURPOSE</p><h2>Learn to construct, communicate and apply mathematics.</h2><p>The course develops conceptual understanding alongside precise algebraic work. Problem solving is central: students move between abstract mathematics, models and unfamiliar real-world contexts.</p><ul><li>Build logical and creative mathematical thinking</li><li>Communicate solutions clearly using standard notation</li><li>Use technology purposefully and understand its limitations</li><li>Develop persistence, inquiry and confidence with unfamiliar problems</li></ul></div><div class="course-principles"><span>01 <b>Understand</b></span><span>02 <b>Connect</b></span><span>03 <b>Reason</b></span><span>04 <b>Apply</b></span></div></section><div class="guide-heading"><p class="eyebrow">ASSESSMENT AT A GLANCE</p><h2>How the HL course is assessed</h2></div><div class="assessment-grid"><article><span>Paper 1</span><strong>30%</strong><h3>2 hours · No technology</h3><p>Compulsory short- and extended-response questions.</p></article><article><span>Paper 2</span><strong>30%</strong><h3>2 hours · Technology allowed</h3><p>Compulsory short- and extended-response questions.</p></article><article><span>Paper 3</span><strong>20%</strong><h3>1 hour · Technology allowed</h3><p>Two compulsory extended problem-solving questions.</p></article><article><span>Exploration</span><strong>20%</strong><h3>Internal assessment</h3><p>An individual mathematical investigation and written report.</p></article></div><section class="guide-note"><strong>How NickolasMath structures the course</strong><p>Five prescribed themes are supported by mathematical exploration, exam skills, technology and regular reflection. HL-only content is clearly separated inside every theme.</p><small>Curriculum source: “Mathematics: analysis and approaches syllabus & course of study”, based on the guide for first assessment 2021.</small></section>`;
  if(page==='learn') el.innerHTML=workspaceHeader(page,'<div class="stat-chip">5 themes · 25 units</div>')+`<div class="syllabus-list">${syllabusTopics.map((topic,i)=>`<details class="syllabus-topic" ${i===0?'open':''}><summary><span class="syllabus-number">${topic.number}</span><div><p>THEME ${topic.number}</p><h2>${topic.title}</h2></div><span class="unit-count">${topic.units.length} units</span><b class="expand-icon">＋</b></summary><div class="syllabus-body"><div class="syllabus-level"><span>SL + HL CORE</span><p>${topic.core}</p></div><div class="syllabus-level hl"><span>HL EXTENSION</span><p>${topic.hl}</p></div><div class="unit-grid">${topic.units.map((unit,j)=>renderUnit(topic,unit,j)).join('')}</div></div></details>`).join('')}</div><section class="exploration-strip"><div><span>BEYOND THE FIVE THEMES</span><h2>Mathematical exploration & exam craft</h2><p>Research, mathematical communication, technology, past-paper technique and reflection are integrated throughout the course.</p></div><button class="primary-button">Explore IA guidance →</button></section>`;
  if(page==='practice') el.innerHTML=workspaceHeader(page,'<div class="stat-chip">Question 1 of 10</div>')+`<div class="practice-layout"><section class="question-card"><p class="eyebrow">CALCULUS · MEDIUM</p><h2>The curve has equation <em>y = x³ − 6x² + 9x + 2</em>. What is the x-coordinate of its local maximum?</h2><div class="formula">f′(x) = 3x² − 12x + 9</div><div class="answer-grid"><button class="answer-option" data-answer="0">A &nbsp; x = −1</button><button class="answer-option" data-answer="1">B &nbsp; x = 1</button><button class="answer-option" data-answer="2">C &nbsp; x = 2</button><button class="answer-option" data-answer="3">D &nbsp; x = 3</button></div><div id="feedback"></div><div class="practice-actions"><button class="secondary-button" id="hintButton">Show hint</button><button class="primary-button" id="checkButton">${workspaceCopy[language].check} <span>→</span></button></div></section><aside class="practice-side"><h3>Session accuracy</h3><div class="score-ring"><strong>72%</strong></div><p>7 correct · 3 to review</p></aside></div>`;
  if(page==='review') el.innerHTML=workspaceHeader(page,'<div class="stat-chip">12 questions due</div>')+`<div class="review-queue">${[['Functions','Composite functions','5 questions'],['Calculus','Chain rule','4 questions'],['Statistics','Normal distribution','3 questions']].map((r,i)=>`<article class="review-card"><span class="tag">${i===0?'OVERDUE':'DUE TODAY'}</span><h3>${r[1]}</h3><p>${r[0]} · ${r[2]}</p><button class="secondary-button">Start review →</button></article>`).join('')}</div>`;
  if(page==='papers') el.innerHTML=workspaceHeader(page,'<div class="stat-chip">3 papers completed</div>')+`<section class="paper-toolbar"><div class="paper-filters"><button class="filter-button active" data-filter="All">All papers</button><button class="filter-button" data-filter="Paper 1">Paper 1</button><button class="filter-button" data-filter="Paper 2">Paper 2</button><button class="filter-button" data-filter="Paper 3">Paper 3</button></div><div class="readiness"><span>Exam readiness</span><strong>68%</strong></div></section><div class="paper-list" id="paperList"></div><section class="mistake-panel"><div><p class="eyebrow">MISTAKE INSIGHTS</p><h2>Turn every lost mark into a next step.</h2><p>Your most frequent issue is <strong>incomplete justification</strong>, followed by algebra slips.</p></div><div class="mistake-tags"><span>Reasoning · 8</span><span>Algebra · 6</span><span>Calculator · 3</span></div></section>`;
  if(page==='progress') el.innerHTML=workspaceHeader(page)+`<div class="progress-cards"><div class="metric-card"><span>Overall mastery</span><strong>52%</strong></div><div class="metric-card"><span>Questions solved</span><strong>284</strong></div><div class="metric-card"><span>Study time</span><strong>31h</strong></div><div class="metric-card"><span>Predicted grade</span><strong>6</strong></div></div><section class="mastery-panel"><h2>Topic mastery</h2>${topics.map((t,i)=>`<div class="mastery-row"><span>${topicNames[language][i]}</span><div class="mastery-bar"><i style="width:${t.progress}%"></i></div><b>${t.progress}%</b></div>`).join('')}</section>`;
  if(page==='practice') setupPractice();
  if(page==='papers') setupPapers();
}

function renderPapers(filter='All'){
  const list=document.querySelector('#paperList');
  const visible=filter==='All'?papers:papers.filter(p=>p.paper===filter);
  list.innerHTML=visible.map(p=>`<article class="paper-card"><div class="paper-date"><strong>${p.year}</strong><span>${p.session}</span></div><div class="paper-info"><span class="paper-label">${p.paper}</span><h3>Mathematics AA HL · ${p.session} ${p.year}</h3><p>◷ ${p.time} min &nbsp; · &nbsp; ${p.marks} marks &nbsp; · &nbsp; ${p.paper==='Paper 1'?'No calculator':'Calculator allowed'}</p></div>${p.score?`<div class="paper-score"><strong>${p.score}%</strong><span>${p.status==='review'?'Needs review':'Completed'}</span></div>`:''}<button class="paper-action" data-paper="${papers.indexOf(p)}">${p.status==='new'?'Start timed paper':p.status==='review'?'Review mistakes':'View results'} →</button></article>`).join('');
}

function setupPapers(){
  renderPapers();
  document.querySelectorAll('.filter-button').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.filter-button').forEach(b=>b.classList.remove('active'));button.classList.add('active');renderPapers(button.dataset.filter);bindPaperActions();}));
  bindPaperActions();
}

function bindPaperActions(){
  document.querySelectorAll('.paper-action').forEach(button=>button.addEventListener('click',()=>{const p=papers[Number(button.dataset.paper)];if(p.status==='new'){button.textContent=`Session ready · ${p.time}:00`;button.classList.add('ready');localStorage.setItem('nickolasmath-active-paper',JSON.stringify(p));}else{button.textContent=p.status==='review'?'Mistakes queued ✓':'Result opened ✓';}}));
}

function setupPractice(){
  let chosen=null;
  document.querySelectorAll('.answer-option').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('.answer-option').forEach(b=>b.classList.remove('selected'));button.classList.add('selected');chosen=button;}));
  document.querySelector('#hintButton').addEventListener('click',()=>{document.querySelector('#feedback').innerHTML='<div class="feedback">Set f′(x) = 0, then use f′′(x) to distinguish the maximum from the minimum.</div>'});
  document.querySelector('#checkButton').addEventListener('click',()=>{if(!chosen)return;document.querySelectorAll('.answer-option').forEach(b=>b.classList.remove('correct','incorrect'));const good=chosen.dataset.answer==='1';chosen.classList.add(good?'correct':'incorrect');document.querySelector('[data-answer="1"]').classList.add('correct');document.querySelector('#feedback').innerHTML=`<div class="feedback ${good?'good':'bad'}">${good?'Correct.':'Not quite.'} f′(x)=3(x−1)(x−3), and f′′(1)=−6, so x=1 is the local maximum.</div>`;localStorage.setItem('nickolasmath-last-answer',good?'correct':'incorrect');});
}

function showPage(page){
  const overview=document.querySelector("#overview"), workspace=document.querySelector("#workspace");
  document.querySelectorAll(".nav-item").forEach(item=>item.classList.toggle("active",item.dataset.page===page));
  if(page==="overview"){overview.hidden=false;workspace.hidden=true;}else{overview.hidden=true;workspace.hidden=false;renderWorkspace(page);}
  document.querySelector(".sidebar").classList.remove("open"); window.scrollTo(0,0);
}

document.querySelectorAll(".nav-item").forEach(item=>item.addEventListener("click",event=>{event.preventDefault();showPage(item.dataset.page)}));
document.querySelector("#continueButton").addEventListener("click",()=>showPage("learn"));
document.querySelector("#backButton").addEventListener("click",()=>showPage("overview"));
document.querySelector("#menuButton").addEventListener("click",()=>document.querySelector(".sidebar").classList.toggle("open"));
document.querySelector("#languageButton").addEventListener("click",()=>{const menu=document.querySelector("#languageMenu");menu.hidden=!menu.hidden});
document.querySelectorAll("[data-lang]").forEach(button=>button.addEventListener("click",()=>{setLanguage(button.dataset.lang);document.querySelector("#languageMenu").hidden=true}));
setLanguage(language);
