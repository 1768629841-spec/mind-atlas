const dimensions=['言语理解','视觉空间','流体推理','工作记忆','加工速度']
const types=['语义辨析','关系类比','平面旋转','镜像定位','序列归纳','数量关系','数字复述','心算更新','字符搜索','符号编码']
const words=[
'斟酌 权衡 果断 怀疑 尝试','妥帖 恰当 细密 顺利 严格','笃定 确信 谨慎 安静 迅速','推敲 琢磨 驳斥 推荐 推迟',
'含蓄 委婉 隐秘 含糊 迟疑','商榷 研讨 交易 指责 谅解','精辟 透彻 精巧 生动 新奇','缜密 周密 繁琐 谨小 宽泛',
'相左 不合 相邻 相助 偏向','不刊之论 不可更改的论断 未公开的评论 引起争议的观点 难以理解的言辞','不赞一词 一句话也不说 不愿称赞 公开反对 字字批评','微言大义 简短话语蕴含深意 小声谈论要事 细节影响全局 以小事说明常识']
const analogies=[
'温度计 气温 秒表 时长 距离 时间点 刻度 测量工具与所测的量','树木 森林 星星 星群 夜晚 天空 轨道 个体与集合','厨师 菜肴 陶工 陶器 窑炉 黏土 转盘 创作者与成品','钥匙 开锁 滤网 过滤 金属 孔径 水流 工具与主要功能',
'脚本 影片 蓝图 建筑 设计师 铅笔 工地 方案与据此完成的作品','序言 正文 前奏 主旋律 尾声 乐器 音高 引入部分与主体','纸张 书本 镜头片段 影片 观众 摄影师 剧本 组成单位与作品整体','风向标 风向 指南针 方位 速度 纬度 磁力 指示工具与读数含义',
'证据 结论 论据 论点 论证 反例 论题 依据与所支持的主张','蒸发 液态变气态 凝华 气态变固态 固态变气态 气态变液态 液态变固态 过程与状态变化','年轮 树龄 地层 岩层形成先后 岩石硬度 山脉高度 气温高低 痕迹与可推断的时间信息','目录 章节 图例 地图符号 地图比例尺 实际距离 地形高度 辅助阅读的内容与其列出的对象']
const mix=a=>{let b=[...a];for(let i=b.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return b}
const range=n=>Array.from({length:n},(_,i)=>i)
function grid(g){
return '<svg viewBox="0 0 100 100" width="96">'+[...g].map((c,i)=>`<rect x="${2+i%3*33}" y="${2+33*Math.floor(i/3)}" width="30" height="30" rx="5" fill="${['#e4e9f0','#254edc','#ff835b'][c]}"/>`).join('')+'</svg>'}
function question(t,i){
let level=Math.floor(i/4), a=i+3,b=i%4+2,c=level+2
function q(title,answer,wrong,why,show='',extra={}){
answer=String(answer)
let opts=mix([...new Set([answer,...wrong.map(String)])])
return {t,title,answer,opts,why,show,...extra}}
function num(title,v,why,show=''){return q(title,v,[v+1,v-b,v+c+1],why,show)}
if(t===0){let [w,v,...r]=words[i].split(' ');return q('与「'+w+'」含义最接近的是？',v,r,w+'在这里指'+v+'。')}
if(t===1){let [x,y,z,v,d,e,f,h]=analogies[i].split(' ');return q('沿用第一组的关系，问号处应填什么？',v,[d,e,f],h+'。',x+' → '+y+'<br>'+z+' → ？')}
if(t<4){
let g=['120000100','001210000','100002001','010200100','102010100','020110001','101200010','110002100','201110010','012001110','211000101','102110010'][i]
let turn=x=>[...('630741852')].map(k=>x[k]).join(''),flip=x=>[...('210543876')].map(k=>x[k]).join('')
let all=[g,turn(g),turn(turn(g)),turn(turn(turn(g)))]
let key=t===2?all[[1,3,2][level]]:flip(all[level])
let op=t===2?['顺时针旋转 90°','逆时针旋转 90°','旋转 180°'][level]:['左右翻转','先顺时针旋转 90°，再左右翻转','上下翻转'][level]
return q('将下图'+op+'，结果是？',key,mix([...new Set([...all,...all.map(flip)])].filter(x=>x!==key)).slice(0,3),'按题意移动每一格，先定位橙色格，再核对蓝色格。',grid(g),{pic:true})}
if(t===5&&i%4===1)return num(`两种票共 ${a+b} 张，单价分别为 3 元和 5 元。共花 ${3*a+5*b} 元，买了几张 5 元票？`,b,`全部按 3 元计算会少 ${2*b} 元，每张差 2 元。`)
if(t===5&&i%4===2)return num(`甲和乙共有 ${a*(c+1)+b} 枚棋子。甲比乙的 ${c} 倍多 ${b} 枚，乙有几枚？`,a,`先减去 ${b} 枚，再平分成 ${c+1} 份。`)
if(t===5&&i%4===3)return num(`三本书两两称重，分别为 ${a+b}、${b+c}、${a+c} 百克。三本合计多少百克？`,a+b+c,'三个读数相加，每本书都计算了两次，再除以 2。')
if(t===7&&i%3===1)return num(`从 ${a*3} 开始，先减 ${b}，再翻倍，最后加 ${c}。得到多少？`,(a*3-b)*2+c,`先得到 ${a*3-b}，乘 2 后再加 ${c}。`)
if(t===7&&i%3===2)return num(`车上原有 ${a+8} 人。第一站下 ${b} 人、上 ${c} 人，第二站下 ${c+1} 人、上 6 人。现在有多少人？`,a+13-b,`第一站后有 ${a+8-b+c} 人，第二站净增加 ${5-c} 人。`)

if(t===4){
let seq=[a];for(let j=0;j<5;j++)seq.push(seq[j]+[b+j,j%2?-(b-1):b+3,seq[j]+b][level])
return num('按同一规律继续，下一项是？',seq.pop(),['相邻差从 '+b+' 开始，每次增加 1。','交替加 '+(b+3)+'、减 '+(b-1)+'。','前一项乘 2 再加 '+b+'。'][level],seq.join(' · ')+' · ?')}
if(t===5)return num(`每个方块比圆球重 ${b} 克。${c} 个方块和 2 个圆球共重 ${c*(a+b)+2*a} 克。一个圆球重多少克？`,a,`减去 ${c*b} 克差额，剩余 ${(c+2)*a} 克相当于 ${c+2} 个圆球。`)
if(t===6){let digits=mix(range(10)).slice(0,4+level+i%2).join(''),rev=i%2===1;return q('按'+(rev?'倒序':'原顺序')+'输入刚才的数字',rev?[...digits].reverse().join(''):digits,[],'原序列为 '+digits+'。','',{digits,rev})}
if(t===7)return num(`仓库有 ${a*b+c} 箱货，运走 ${c} 箱后，剩下的平均分给 ${b} 家店。每家再收到 ${c+1} 箱，每家共收到多少箱？`,a+c+1,`先算（${a*b+c} − ${c}）÷ ${b}，再加 ${c+1}。`)
let time=12-level*2
if(t===8){
let ss=mix(['BP','PB','BR','RB','RP','PR','BB','PP','RR','BQ','QB','RQ','QR','PQ','QP']).slice(0,7+level*3),target=ss.pop(),n=i%3+1
let row=mix([...ss,...Array(n).fill(target)])
return q('完全相同的「'+target+'」出现几次？',n,[0,1,2,3],'匹配位置为第 '+row.flatMap((x,j)=>x===target?[j+1]:[]).join('、')+' 组。',row.join('  '),{time})}
let icons=mix(['◆','▲','●','★','■','✚']),keys=mix(range(6)).slice(0,3+level),v=keys.map(k=>k+1).join('')
return q('按对照表，选出下排符号对应的数字串。',v,keys.slice(0,3).map((_,j)=>{let arr=[...v];[arr[j],arr[(j+1)%v.length]]=[arr[(j+1)%v.length],arr[j]];return arr.join('')}),'从左至右查表，得到 '+v+'。',icons.map((x,k)=>x+(k+1)).join(' ')+'<hr>'+keys.map(k=>icons[k]).join(' '),{time})
}
function build(n){return types.flatMap((_,t)=>[0,4,8].flatMap(k=>mix(range(4)).slice(0,n/30).map(i=>question(t,k+i))))}


