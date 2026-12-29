const $=s=>document.querySelector(s),key='mindmap-v1',label=n=>n===30?'快速版':'完整版'
let state,n=30,timer,startAt,selected='',current
try{state=JSON.parse(localStorage.getItem(key))}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch{}}
function page(html,test=false){
clearInterval(timer)
$('main').innerHTML=html
$('#top').innerHTML=test?'<button onclick="home()">返回首页</button>':'<small>COGNITIVE ATLAS</small>'
scrollTo(0,0)}
function home(){
page(`<section class="hero"><svg class="art" viewBox="0 0 360 272" aria-hidden="true">
<g transform="translate(46 4)">
<path fill="#254ee1" d="M0 88A88 88 0 0 1 88 0V88Z M90 0h88v88A88 88 0 0 1 90 0 M180 90h88v88h-88Z M0 180h88v88Z"/>
<circle cx="224" cy="44" r="44" fill="#ff865c"/><circle cx="44" cy="134" r="44" fill="#132d67"/>
<path fill="#88b5ff" d="M90 178V90h88ZM90 180h88v88h-88zM180 268a88 88 0 0 1 88-88v88Z"/>
<path fill="#ff865c" d="M90 178h88V90Z"/><circle cx="134" cy="224" r="25" fill="#244de1"/><path fill="#152e66" d="M180 90h88l-88 88Z"/>
<g stroke="white" fill="none" stroke-width="2"><circle cx="44" cy="134" r="29"/><circle cx="44" cy="134" r="17"/><path d="M200 44h48m-24-24v48"/></g></g></svg>
<em>01 — 05　/　思维探索</em><h1>成人五维认知测评</h1><p>从理解词语到捕捉符号，<br>看看你更擅长哪类任务。</p></section>
<section>${state?`<button class="wide" onclick="resume()">${state.answers.length===state.list.length?'查看上次报告':'继续上次测评'} · ${state.answers.length}/${state.list.length} →</button><hr>`:''}
<h2>选择测评版本</h2><div class="pair">${[30,60].map(v=>`<button class="${n===v?'on':''}" onclick="n=${v};home()">${label(v)} · ${v} 题<small>预计 ${v===30?'10–15':'20–30'} 分钟</small></button>`).join('')}</div>
<button class="primary wide" onclick="begin()">开始${label(n)}测评　→</button>
<p style="margin:12px 0 0">请独立作答，不用纸笔。部分题目限时或仅展示一次。进度和最近报告仅存本机浏览器，开始新测评会覆盖旧记录。</p>
${state?'<button onclick="erase()">清除本机记录</button>':''}</section>
<section><h3>五个维度 · 十项任务</h3><div class="five">${dimensions.map((d,j)=>`<div><strong>0${j+1}　</strong>${d}<small>${types.slice(j*2,j*2+2).join(' · ')}</small></div>`).join('')}</div><hr><p>完成后可查看五维雷达图、逐题解析与练习建议，保存分享卡或打印报告。每题等权，答对得 1 分，跳过和超时计 0 分。用时单独记录。</p></section>`)}
function erase(){if(confirm('清除这台设备上的测评记录？')){state=null;save();home()}}
function begin(){if(state&&!confirm('开始新测评将替换上次记录，继续吗？'))return
state={list:build(n),answers:[]};save();resume()}
function resume(){
let i=state.answers.length
current=state.list[i]
if(!current)return report()
if(state.deadline&&Date.now()>=state.deadline)return answer('超时')
let q=current
if((q.time||q.digits)&&!state.started){
page(`<section class="test"><em>第 ${i+1} 题 · ${types[q.t]}</em><h2>${q.time?`本题限时 ${q.time} 秒`:`请按${q.rev?'倒序':'原顺序'}记忆数字`}</h2><p>${q.time?'点击后立即计时，点选答案即提交。超时后自动结束本题。':'整组数字只展示一次，消失后请用屏幕键盘输入。'}</p><button class="primary wide" onclick="run()">准备好了　→</button></section>`,true);return}
run()}
function run(){
let q=current,i=state.answers.length,m=state.list.length
startAt=state.started ||= Date.now()
if(q.time)state.deadline=startAt+q.time*1000
save()
let left=q.digits?startAt+q.digits.length*700-Date.now():0
if(left>0){page(`<section class="test center"><p>请记住 · ${q.rev?'倒序':'原顺序'}输入</p><div class="score" style="letter-spacing:5px">${q.digits}</div></section>`,true);timer=setTimeout(run,left);return}
selected=''
page(`<section class="test"><nav><strong>${dimensions[q.t>>1]} · ${types[q.t]}</strong><span>${i+1} / ${m}</span></nav><progress max="${m}" value="${i+1}"></progress>
<h2>${q.title}</h2>${q.time?'<b id="clock"></b> · 点选即提交':''}
${q.digits?`<div class="show" id="entry">—</div><div class="keys">${[1,2,3,4,5,6,7,8,9,'清空',0,'退格'].map(x=>`<button onclick="digit('${x}')">${x}</button>`).join('')}</div>`:`${q.show?`<div class="show">${q.show}</div>`:''}<div class="options">${q.opts.map((o,k)=>`<button onclick="pick(${k},this)"><i>${'ABCD'[k]}</i>${q.pic?grid(o):o}</button>`).join('')}</div>`}
<div class="row" style="margin-top:24px"><button onclick="answer('跳过')">跳过</button>${q.time?'':`<button id="next" disabled class="primary" onclick="answer(selected)">${i+1===m?'生成报告':'下一题　→'}</button>`}</div></section>`,true)
if(q.time){let tick=()=>{let r=Math.ceil((state.deadline-Date.now())/1000);if(r<=0)return answer('超时');$('#clock').textContent='剩余 '+r+' 秒'};timer=setInterval(tick,150);tick()}}
function digit(x){selected=x==='清空'?'':x==='退格'?selected.slice(0,-1):(selected+x).slice(0,current.digits.length);$('#entry').textContent=selected||'—';$('#next').disabled=selected.length!==current.digits.length}
function pick(k,el){selected=current.opts[k];if(current.time)return answer(selected);document.querySelectorAll('.options button').forEach(b=>b.classList.toggle('on',b===el));$('#next').disabled=false}
function answer(v){
if(state.deadline&&Date.now()>=state.deadline)v='超时'
state.answers.push({v,sec:Math.round(((v==='超时'?state.deadline:Date.now())-state.started)/1000),ok:v===current.answer})
delete state.started;delete state.deadline;save();resume()}

