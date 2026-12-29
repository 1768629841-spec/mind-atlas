const tips=[
'读一段短评，圈出关键词，先用近义词替换，再检查语气是否改变。遇到类比题，先用一句话说清两个词的关系。',
'在纸上画九宫格，标出两个角点。想象旋转后的位置，再实际转动纸张核对。翻转时先找对称轴。',
'看到数列先记录相邻差，再看奇偶位是否交替。做数量题时，先把不同物体换成同一个单位。',
'从四位数字开始，每两位一组复述，熟悉后再倒序。心算时只保留当前小计，逐步更新。',
'查找相似字符时固定从左往右扫，每看完一组再移到下一组。先在不限时条件下练准，再缩短时间。']
function radar(scores){
let xy=(i,r)=>[180+r*Math.sin(i*2*Math.PI/5),164-r*Math.cos(i*2*Math.PI/5)]
let poly=(s,fill,stroke)=>`<polygon points="${s.map((v,i)=>xy(i,v)).join(' ')}" fill="${fill}" stroke="${stroke}" stroke-width="1.6"/>`
return `<svg id="radar" viewBox="0 0 360 320">${[1,2,3,4,5].map(j=>poly(Array(5).fill(j*21),'none','#cdd8ef')).join('')}${poly(scores.map(v=>1.05*v),'#406aff44','#244de1')}${scores.map((v,i)=>{let [x,y]=xy(i,144);return `<text x="${x}" y="${y}" font-size="13" text-anchor="middle" fill="#152344">${dimensions[i]}<tspan x="${x}" dy="18">${v}%</tspan></text>`}).join('')}</svg>`}
function report(){
const {list,answers}=state,m=list.length
function stat(a){return {ok:a.filter(v=>v.ok).length,sec:a.reduce((s,v)=>s+v.sec,0),n:a.length}}
let total=stat(answers),stats=range(10).map(j=>stat(answers.filter((_,i)=>list[i].t===j)))
let scores=dimensions.map((_,j)=>Math.round((stats[2*j].ok+stats[2*j+1].ok)*500/m))
let high=Math.max(...scores),low=Math.min(...scores),names=v=>dimensions.filter((_,j)=>scores[j]===v).join('、')
let missed=answers.filter(x=>['跳过','超时'].includes(x.v)).length
let title=missed>m/3?'本次作答不完整':high===low?'五项正确率相同':names(high)+'表现领先'
page(`<section class="center"><em>思维图谱　/　${label(m)}报告</em><h2>${title}</h2><div class="score">${total.ok} / ${m}</div><p>答对题数 · 跳过或超时 ${missed} 题 · 约 ${Math.floor(total.sec/60)} 分 ${total.sec%60} 秒</p>${radar(scores)}
<p>各维度本次正确率，外圈为 100%。用时含答题时离开页面的时间。</p>
<div class="row"><button onclick="card()">保存分享卡</button><button onclick="window.print()">打印 / PDF</button><button onclick="home()">返回首页</button></div></section>
<section><h2>如何读这份结果</h2><p>${missed>m/3?'跳过或超时较多，建议在不受打扰时再试一次。':high===low?'本次各项得分一致，可从下方查看每项任务的用时和错题。':`${names(high)}与${names(low)}的正确率相差 ${high-low} 个百分点。建议先复盘${names(low)}中的错题，区分理解偏差和时间不足。`} 每项只有 ${m/5} 题，题型难度不同，差异仅描述本次表现。</p>
${dimensions.map((d,j)=>{let [a,b]=stats.slice(j*2,j*2+2);return `<hr><h3>${d}　<strong>${scores[j]}%</strong></h3>${[a,b].map((x,k)=>`<div class="row"><span>${types[j*2+k]}</span><small>答对 ${x.ok}/${x.n}　共 ${x.sec} 秒</small></div>`).join('')}<p style="margin-top:12px">${a.ok===b.ok?'':`可以先练习「${types[2*j+(a.ok>b.ok?1:0)]}」。`}${tips[j]}</p>`}).join('')}</section>
<section class="noprint"><div class="row"><h2>逐题复盘</h2><label><input type="checkbox" onchange="document.querySelectorAll('.correct').forEach(x=>x.classList.toggle('off',this.checked))"> 仅看错题</label></div>
${list.map((q,i)=>{let x=answers[i],fmt=v=>q.pic&&v.length===9?grid(v):v;return `<details class="${x.ok?'correct':''}"><summary>${i+1} · ${types[q.t]}　${x.ok?'✓ 正确':x.v==='跳过'||x.v==='超时'?x.v:'× 错误'}　<small>${x.sec} 秒</small></summary>${q.title}${q.show&&!q.digits?`<div class="show">${q.show}</div>`:''}<div>你的答案　${fmt(x.v)}</div><strong>正确答案　${fmt(q.answer)}</strong><p>${q.why}</p></details>`}).join('')}</section>`,true)
$('#top').innerHTML='<button onclick="home()">返回首页</button>'
}
function card(){
let canvas=document.createElement('canvas');canvas.width=900;canvas.height=1130
let ctx=canvas.getContext('2d'),im=new Image()
ctx.fillStyle='#eff3ff';ctx.fillRect(0,0,900,1130);ctx.textAlign='center'
function line(s,y,size){ctx.fillStyle='#173695';ctx.font='bold '+size+'px sans-serif';ctx.fillText(s,450,y,820)}
line('思维图谱  /  成人五维认知测评',100,38);line('答对 '+$('.score').textContent+' 题',210,66)
im.onload=()=>{ctx.drawImage(im,0,245,900,800);line('本次正确率 · 仅供自我探索 · 非 IQ 分数',1070,28)
let a=document.createElement('a');a.href=canvas.toDataURL();a.download='思维图谱.png';a.click()}
im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent($('#radar').outerHTML.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="360" height="320" '))}
home()
