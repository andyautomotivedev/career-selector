import {rare,init,meters,current,take,specials,resolve,crossroads,assets,spread} from './life.js?v=05'
import {episode,apply,ending,titles as prior} from './fates.js?v=05'
import {art} from './office.js?v=05'
import {loan,settle} from './economy.js?v=05'
class CareerLab extends HTMLElement{
 async connectedCallback(){
 if(this.shadowRoot)return
 const host=this,root=this.attachShadow({mode:'open'})
 root.innerHTML='<link rel="stylesheet" href="'+new URL('../css/style.css?v=05',import.meta.url)+'"><main>載入中…</main>'
 const jobs=await fetch(new URL('../data/careers.json?v=05',import.meta.url)).then(r=>r.json()).catch(()=>null)
 if(!jobs){root.querySelector('main').textContent='職業資料載入失敗，請檢查 data/careers.json。';return}
const db=await fetch(new URL('../data/stories.json?v=05',import.meta.url)).then(r=>r.json()).catch(()=>null)
if(!db){root.querySelector('main').textContent='缺少 data/stories.json，請重新整理';return}
const titles=[...prior,...db.trades.flatMap(x=>[x[4],x[10]]),...specials.map(x=>x[0])]
let j=0,mode,era,i,s,ends,historyLog
const app=root.querySelector('main'),pick=n=>Math.floor(Math.random()*n)
function screen(content,menu=false){app.innerHTML='<header>◆ PARALLEL CAREERS　/　05 '+(menu?'':'<button onclick="this.getRootNode().api.home()">回首頁</button>')+'</header>'+content+'<footer>CAREER SELECTOR　v0.5　 ·　架空故事 · 股價與泡沫均為虛構</footer>';window.scrollTo(0,0)}
const bookKey='career-endings-05'
function book(){try{return JSON.parse(localStorage.getItem(bookKey)||localStorage.getItem('career-endings-04'))||[]}catch{return []}}
function gallery(){let found=book();return '<details class="album"><summary>結局圖鑑　'+found.length+' / 60</summary>'+titles.map((t,k)=>([0,8,16,56].includes(k)?'<h3>'+({0:'1995',8:'2025',16:'職業專屬',56:'人生轉向'})[k]+'</h3>':'')+'<span class="badge">'+(k+1)+'　'+(found.includes(k)?t:'？？？')+'</span>').join('')+'</details>'}
function home(){screen(`${getSave()?'<button class="full ice" onclick="this.getRootNode().api.resume()">▶ 繼續上次的人生 · '+jobs[getSave().j][0]+'</button>':''}<h1>職涯選擇器</h1><p>同一份工作，晚了三十年入行。當年的一個決定，誰還記得？</p><div class="intro"><b>20 種職業</b>　30 條連鎖故事　·　60 個結局</div><p></p>
<div class="row"><select aria-label="職業" onchange="this.getRootNode().api.selectJob(this.value)">${jobs.map(([name],k)=>'<option value="'+k+'" '+(j==k?'selected':'')+'>'+name+'</option>').join('')}</select><button onclick="this.getRootNode().api.randomJob()">⚄ 隨機抽職業</button></div>
<div class="grid">${[0,1].map(n=>`<section class="${n?'new':''}">${art(n)}<article><b class="big">${n?2025:1995}</b><p>${n?'公司給你一個 AI 帳號。':'師傅給你一本舊筆記。'}</p><button class="full ${n?'ice':'hot'}" onclick="this.getRootNode().api.start(${n})">${n?'登入第一天 →':'從學徒開始 →'}</button></article></section>`).join('')}</div>
<button class="full" onclick="this.getRootNode().api.start(2)">⇄　平行人生　先玩 1995，再玩 2025 →</button>${gallery()}<details><summary>玩法與存檔</summary>有機會遇到額外的隱藏奇遇。每局隨機抽取四條有後續的故事、十場生活奇遇和一件職業委託，另有五次工作決策、五次年代插曲與五次人生事件。股票、泡沫及報酬均為架空劇情。數字以虛構新台幣萬元計，薪資、通膨與房價均為遊戲設定。結局後可下載圖卡。新開局會覆蓋本機唯一存檔。投資於年底投入，隔年才計損益。退休帳戶自薪資提撥 6%。</details>`,true)}
let base;function start(m){base=null;mode=m;ends=[];begin(m==1?1:0)}
function begin(n){era=n;i=0;s=[5,0,0,0];historyLog=[];f={path:[],stake:0,due:0,loss:0,debt:0,monthly:0,fund:0,pension:0,target:0,year:era?2025:1995,cash:era?20:10,pay:(era?4.3:2.5)*[1.25,1,.95,.98,1,1.17,.94,1.14,1,.91,.88,1.05,1.02,.93,1.08,.9,1.3,.84,1,.97][j],house:0,family:0,side:0,skills:0,phase:0,rolls:Array.from({length:5},()=>pick(2)),note:''};init(f,era,base);base=f.base;f.ticket=Math.random()<.32?(era?5:0)+pick(5):-1;f.lucky=Math.random()<(era?.3:.55);record(f.tip);play()}
function shock(){
let list=era?[
['AI 工具補助',2],['資料整理外包案',4],['舊工具停用，重買授權',-3],['自動化獎金',6],['轉職課程支出',-2]
]:[['第一筆年終',2],['網路泡沫，客戶倒帳',-5],['金融海嘯，無薪假',-9],['疫情期間，臨時添購遠端設備',-4],['受邀擔任技術顧問',12]]
if(f.rolls[i]){let [t,x]=list[i];f.cash+=x;let msg=t+'，現金 '+(x>0?'+':'')+x+' 萬。';f.note+=' '+msg;record(msg)}
}
function play(){
if(f.target>f.year){save();return annual()}
if(i===5&&f.last==null){
 save()
 return panel('回撥那通電話',f.friend+'傳來訊息：「你還記得那次'+db.threads[f.arcs[0]][0]+'嗎？我聽說'+(era?'你們公司把整個部門交給了 AI。':'你下星期就退休了。')+'」<br>桌上還擺著「'+db.trades[j][era*6]+'」的資料。',crossroads(f,era),'wrap')
}
if(i<5){save();
 if(!f.phase){
 if(f.ticket>=0&&!f.claimed&&i===[2,3,4,4,3,0,1,2,3,4][f.ticket]){
 const [title,body,x,xv,y]=rare[f.ticket]
 return panel(title,body,[[x,'現金 +'+xv+' 萬'],[y,'可能賺錢，也可能倒貼']],'chance','✦ 隱藏奇遇 · 虛構故事')
 }
 const c=current(f,db,i,j,era)
 if(c)return panel(c.title,c.body,c.opts,'sideStory',c.group)
 }
 if(f.phase){
 if(f.path.length>i)return life()
 let [title,body,...choices]=episode(era,i,f)
 return panel(title,body,choices.map(([t,h,min])=>[t,h+(min>f.cash?'（現金不足）':''),!!min&&min>f.cash]),'fork')
}}
let [job,task,project,clue,skill,retire]=jobs[j]
let story=era?[
[2025,'數位學徒',`報到第一天，學長要你練習${task}。他忙著開會，只留下一個 AI 帳號。「下班前交一份操作紀錄。」`,'自己先做，再跟 AI 對答案','直接用 AI 跑完，整理成範本'],
[2026,'第一個案子',`你接下「${project}」。AI 說一切正常，你卻發現${clue}。主管看完報告，要求全員把經驗寫成 AI Skill，列入考績。`,'整理例外情況，保留人工覆核','建立一鍵執行的 Skill'],
[2027,'年度創新獎',`你寫的「${skill}」Skill 登上公司排行榜。獎金還沒入帳，主管就請你把整組人的案例都教給它。`,'帶同事一起驗證每一筆結果','批次匯入全部核准案例'],
[2028,'消失的座位',`上週還坐在旁邊的兩位同事，今天只剩桌上的杯子。主管要你把「${project}」這類工作交給 Agent 獨立處理。`,'爭取試行期，建立驗收標準','提前上線，爭取結案獎金'],
[2029,'最後一次交接',`系統只剩一題答錯。你一眼就認出那個老問題。主管說：「把最後的判斷方式補進去，明年就不用再加班了。」`,'完成交接，另外整理個人作品集','完成交接，送出自動化成果報告']
]:[
[1995,'跟師傅入行',`22 歲，你成了${job}學徒。師傅要你練習${task}。他把一疊舊案放在桌上：「明天告訴我，哪一份有問題？」`,'留下來逐份比對','跟著師傅拜訪老客戶'],
[1998,'第一次獨立接案',`「${project}」明天就要交件。你總覺得哪裡不對，終於發現${clue}。電話響了，是客戶。`,'提出證據，爭取重做','和客戶一起討論替代方案'],
[2005,'靠經驗吃飯',`別組卡了兩週的案子，你翻出七年前的筆記，兩小時就找到了原因。從此有人指名要你負責${skill}。`,'專攻業界最難的案子','成立自己的接案團隊'],
[2015,'換你當師傅',`新人問你怎麼學會${task}。你差點脫口而出「回去自己查」，卻看見對方手上那本寫得密密麻麻的筆記。`,'手把手帶他重做舊案','讓新人主導下一個案子'],
[2025,'大師的最後一堂課',`入行三十年，連當年的學徒都開始帶人。公司請你審查 AI 的${skill}成果。螢幕上，竟然又出現當年的疏漏。`,'把一生案例編成教材','開放工作室，親自收徒']
]
if(i===5)return finish(retire,skill)
let [year,title,body,a,b]=story[i]
let [caseName,detail,first,second,finalName,legacy,ai]=jobs[j].slice(6)
if(i===2){title=caseName;body=detail+(era?' 主管要你把這次判斷交給 Agent，明天起全組共用。':' 師傅說這次由你拍板，客戶等著回覆。');a=first;b=second}
if(i===3)body+=(historyLog.some(line=>line.endsWith(first))?' 你把上次親自查證的過程講給新人聽。':' 部門沿用了你上次整理的資料。')
if(i===4&&!era)title=finalName
panel(title,body,[a,b].map((t,k)=>[t,era?(k?'月薪 +13% · 加速自動化':'月薪 +7% · 增加轉職準備'):(k?'月薪 +23% · 累積人脈':'月薪 +17% · 精進技術')]),'choose')
}
let f,storageOK=true
const key='career-selector-standalone-05',fmt=x=>x.toFixed(1)+' 萬',startYear=()=>era?2025:1995,price=()=> (era?1480:360)*1.036**(f.year-startYear()),cost=()=>((era?2.65:1.55)+f.family*.42-(f.house?.5:0))*1.019**(f.year-startYear()),net=()=>f.stake-f.due+f.cash+f.fund+f.pension-f.debt+(f.house?price()*f.house:0)
function save(){try{localStorage.setItem(key,JSON.stringify({j,mode,era,i,s,ends,historyLog,f}))}catch{storageOK=false}}
function getSave(){try{return JSON.parse(localStorage.getItem(key))}catch{return null}}
function resume(){let z=getSave();if(!z)return home();({j,mode,era,i,s,ends,historyLog,f}=z);base=f.base;ends.length&&ends.at(-1).era===era?report():play()}
function stats(){return '<div class="stats">'+[['月薪',f.pay],['每月生活費',cost()],['現金',f.cash],['房價',price()]].map(([t,x])=>'<div><small>'+t+'</small><b>'+fmt(x)+'</b></div>').join('')+'</div>'}
function chance(k,t){
 if(f.claimed)return
 const c=rare[f.ticket],delta=k?c[f.lucky?5:6]:c[3]
 f.claimed=true;f.cash+=delta
 f.tip=(k?c[f.lucky?7:8]:'你把這次機會讓給了下一個人。')+' 現金變動 '+delta+' 萬。'
 record('✦ '+c[0]+' · '+t+' · '+f.tip);play()
}
function sideStory(k){
 const c=current(f,db,i,j,era)
 record(take(f,c,k))
 play()
}
function wrap(k,t){f.last=k;record(t);play()}
function panel(title,body,options,act,caption){
const count=Number(!!f.claimed)+f.plans.slice(0,i).flat().length+f.turn+i*3+(f.phase?(act==='fork'?1:2):0)+1
screen(`<div class="row"><h2>${jobs[j][0]}</h2><small>${storageOK?'已自動存檔':'無法儲存'} · ${count} / ${f.claimed||act==="chance"?36:35}</small></div>${stats()}${meters(f)}<section class="scene ${era?'new':''}"><div>${art(era,era?Math.max(1,3-Math.floor(i/2)):Math.min(3,i+1),i,f.year,!!era&&!f.phase&&[2,4].includes(i))}</div><article>
<b>${f.year} 年 · ${22+f.year-startYear()} 歲　/　${caption|| (act==='wrap'?'人生岔路':act==='fork'?'年代插曲 · 虛構行情':f.phase?'人生事件':'職涯決策')}</b><h2>${title}</h2>
${f.tip?'<div class="memo">'+f.tip+'</div>':''}${f.note?'<div class="note">'+f.note+'</div>':''}<p>${body}</p>
<small>專業 ${s[0]+f.craft}　${era?'AI 接手':'聲望'} ${s[1]}%　${era?'Skill '+f.skills+' 個':'徒弟 '+s[2]+' 人'}</small><progress max="100" value="${s[1]}"></progress>
${options.map(([t,h,lock],k)=>`<button class="full" ${lock?'disabled':''} onclick="this.getRootNode().api.${act}(${k},this.firstChild.textContent)">${t}<small>${h}</small></button>`).join('')}
<details><summary>查看收支和歷程</summary>淨資產 ${fmt(net())} · 其他月收支 ${fmt(f.side)}<br>劇情持倉 ${fmt(f.stake)} · 借款本息 ${fmt(f.due)}<br>每年生活費增加 1.9%，房價增加 3.6%。購屋可選貸款或全額，扣除租屋開銷。負現金視為無息負債。<p>${historyLog.join('<br>')}</p></details></article></section>`)}
function advance(y){f.target=y}
function annual(){
 const y=f.year, left=f.target-y
 screen(`<h2>${y} 年度計畫 · ${jobs[j][0]}</h2>${stats()}${meters(f)}<section class="scene"><div>${art(era,era?1:Math.min(3,i+1),i,y)}</div><article>
 <b>距離下一個轉折還有 ${left} 年</b><p>${f.note}</p>
 <p>投資帳戶 ${fmt(f.fund)}　退休帳戶 ${fmt(f.pension)}<br>房貸餘額 ${fmt(f.debt)}　月付 ${fmt(f.monthly)}</p>
 <label>年度投資組合 <select onchange="this.getRootNode().api.asset(this.value)">${assets.map((x,k)=>'<option value="'+k+'" '+(f.asset===k?'selected':'')+'>'+x+'</option>').join('')}</select></label>
 <small>所有持倉隨選擇切換，模擬波動 ×${spread[f.asset]}。每年提撥薪資 6% 到退休帳戶。基金每年隨機變動 ${(-14*spread[f.asset]).toFixed(1)}% 到 +${(19*spread[f.asset]).toFixed(1)}%，年底才投入新資金。</small>
 <button class="full hot" onclick="this.getRootNode().api.tick(0,1)">保留現金 · 過一年</button>
 <button class="full" onclick="this.getRootNode().api.tick(1,1)">投入剩餘現金的 20% · 過一年</button>
 ${left>1?'<button class="full" onclick="this.getRootNode().api.tick(0,99)">保留現金，快轉到 '+f.target+' 年 →</button><button class="full" onclick="this.getRootNode().api.tick(1,99)">每年投資，快轉到 '+f.target+' 年 →</button>':''}
 </article></section>`)
}
function tick(invest,n){
 while(n--&&f.year<f.target){
 const {delta,rate,buy}=settle(f,cost(),invest)
 f.note=assets[f.asset]+' · 上年度現金變動 '+fmt(delta)+'，投入 '+fmt(buy)+'，既有基金報酬 '+Math.round(rate*100)+'%。'
 record(f.note)
 }
 if(f.year===f.target&&f.phase)shock()
 play()
}
function record(t){historyLog.push(f.year+'　'+t)}
function choose(k,t){
record(t);f.tip='';s[0]+=k?10:19;s[1]+=era?(k?19:12):(k?20:16);s[2]+=era?(k?1:4):(i>=3?(k?8:4):0)
f.pay*=era?(k?1.13:1.07):(k?1.23:1.17)
f.skills+=era?(k?12:4):0;f.phase=1
f.note=era?'你交付了 '+(k?12:4)+' 個 Skill，主管核准加薪。':'新合約談成了，師傅把你的名字寫進負責人欄。'
advance(era?2025+i:[1996,2000,2008,2020,2032][i]);if(f.target===f.year)shock();play()}
function fork(k,t){
 f.tip='';const outcome=apply(era,i,k,f)
 record(t+' · '+outcome)
 f.note=outcome
 play()
}
function life(){
const r=f.rolls[i],house=['買下自住房',f.cash>=price()?'全額支付 '+fmt(price()):'現金不足，需 '+fmt(price()),f.cash<price()]
let events=[
[era?'生成式 AI 熱潮':'第一筆積蓄',r?'朋友約你下班後一起接案，想先租一間工作室。':'老客戶問你能不能週末接案，你得先添購設備。',['開始副業','支出 6 萬，每月收入 +0.6 萬'],['保留現金','維持目前收支']],
[era?'週五的求婚':'網路泡沫', (era?'同事都在討論 AI 獎金，':'網路公司突然撤單，')+(r?'伴侶卻在看登記結婚的日子。':'伴侶問你，要把婚禮延到明年嗎？'),['登記結婚','花費 5 萬，增加家庭生活費'],['暫時維持現狀','存下這筆錢']],
[era?'合約縮水':'金融海嘯',r?'客戶砍了預算。另一家公司願意接手你的專長。':'部門凍結調薪，獵頭來電，新的職位需要重新受訓。',['轉職受訓','花費 12 萬，月薪 +15%'],['留在原團隊','月薪 −5%，專業 +5']],
[era?'下班後的選擇':'疫情下的家',f.family?'你和伴侶討論要不要迎接新成員。':'你打算把現在住的地方改成接案工作室。',f.family?['迎接孩子','支出 8 萬，增加家庭生活費']:['成立工作室','支出 18 萬，其他月收支 +1.2 萬'],['保留生活空間','維持目前收支']],
['買房的距離','這間房的總價等於你目前 '+(price()/f.pay/12).toFixed(1)+' 年的全額薪水。房東問你想不想買下來。',house,['繼續租屋','保留現金'],['搬進小宅','全額支付 '+fmt(price()*.45)+'，房產按 45% 計',f.cash<price()*.45]]
]
let [t,b,...opts]=events[i]
if(i===4)for(const ratio of [1,.45]){
const l=loan(price()*ratio)
opts.push([ratio===1?'貸款買房':'貸款買小宅','頭期 '+fmt(l.down)+' · 30 年固定 2.4% · 月付 '+fmt(l.monthly),f.cash<l.down])
}

panel(t,b,opts,'decide')}
function decide(k,t){
record(t);f.note='';let before=f.cash
if(!k){
if(i===0){f.cash-=6;f.side+=.6}
if(i===1){f.cash-=5;f.family++}
if(i===2){f.cash-=12;f.pay*=1.15}
if(i===3){if(f.family){f.family++;f.cash-=8}else{f.cash-=18;f.side+=1.2}}

}else if(i===2){f.pay*=.95;s[0]+=5}
if(i===4&&k!==1){f.house=k===2||k===4?.45:1
if(k>=3){let l=loan(price()*f.house);f.debt=l.debt;f.monthly=l.monthly;f.cash-=l.down}else f.cash-=price()*f.house}
f.note=t+'，當下現金變動 '+fmt(f.cash-before)+'。'
f.turn=0;i++;f.phase=0
advance(era?(i===5?2030+Math.floor((95-s[1])/15):2025+i):[0,1998,2005,2015,2025,2038][i]);play()}
function finish(retire,skill){
let badges=era?['自我取代',s[1]>=85?'年度最佳員工':'最後一個人類']:['一代宗師',s[2]>=12?'桃李滿門':'技藝傳承']
if(f.claimed)badges.push("隱藏奇遇")
if(f.house)badges.push('有殼人生')
if(f.side)badges.push('斜槓人生')
if(f.family===2)badges.push('一家三口')
if(era&&f.path[1]===2){f.cash-=12;record('離職扣回留任獎金 12 萬')}
let [id,story]=ending(era,f,s,net())
;[id,story]=resolve(f,j,era,db,id,story)
let title=titles[id]
try{localStorage.setItem(bookKey,JSON.stringify([...new Set([...book(),id])]))}catch{}
let text=era?'公司讓 AI 接手了'+skill+'，你的職位被裁撤。'+(f.loss?'泡沫破裂時，基金從高點跌掉了 '+fmt(f.loss)+'。':''):'你從學徒成為'+skill+'大師，帶過 '+s[2]+' 位徒弟。'
if(id>=16&&id<56)text+='你還記得「'+db.trades[j][era*6]+'」那天，你選擇'+db.trades[j][era*6+2+f.trade]+'。'
text+=story
if(!era&&f.path[0]===0&&f.path[1]===0)badges.push('餅乾盒十倍股')
if(era&&f.loss)badges.push('泡沫倖存者')
if(f.debt)badges.push('帶著房貸離場')
ends.push({base:f.base,outcomes:f.outcomes,score:[f.body,f.stress,f.joy,f.link],title,id,debt:f.debt,fund:f.fund,pension:f.pension,era,badges,text,year:f.year,age:22+f.year-startYear(),pay:f.pay,cost:cost(),cash:f.cash,net:net(),house:f.house,side:f.side,history:historyLog.slice(),price:price()})
save();report()}
function report(){
screen('<h2>'+jobs[j][0]+' ／ 人生報告</h2><div class="'+(ends.length===2?'grid result':'')+'">'+ends.map(e=>`<section class="${e.era?'new':''}">${art(e.era,e.era?0:3,5,e.year)}<article><b>${e.year} 年 · ${e.age} 歲</b><h2>${e.title}</h2><p>${e.text}</p>${e.badges.map(x=>'<span class="badge">'+x+'</span>').join('')}<p>離職前月薪 ${fmt(e.pay)}<br>每月生活費 ${fmt(e.cost)}<br>其他月收支 ${fmt(e.side)}<br>現金 ${fmt(e.cash)} · ${e.house===1?'自住房':e.house?'小宅':'租屋'}<br>基金 ${fmt(e.fund)} · 退休帳戶 ${fmt(e.pension)}<br>剩餘房貸 ${fmt(e.debt)}<br><b>淨資產 ${fmt(e.net)}</b></p><div class="memo">體力 / 壓力 / 幸福 / 人脈　${e.score.join(' / ')}</div><details><summary>四段重逢</summary>${e.outcomes.join('<br>')}</details><details><summary>回顧選擇與隨機事件</summary>${e.history.join('<br>')}</details></article></section>`).join('')+'</div>'+gallery()+'<p>兩條人生的工作年數不同，金額為各自結局當年的虛構名目值。</p>'+(mode===2&&!era?'<button class="full ice" onclick="this.getRootNode().api.begin(1)">換到 2025 年，從學徒重新開始 →</button>':'<button class="full hot" onclick="this.getRootNode().api.share()">下載人生分享卡 PNG</button><button class="full" onclick="this.getRootNode().api.randomJob()">重新投胎 ↻</button>'))}
function share(){
let c=document.createElement('canvas'),g=c.getContext('2d');c.width=1080;c.height=1350
function rect(x,y,w,h,col){g.fillStyle=col;g.fillRect(x,y,w,h)}
function line(t,y,size,col='#faf5df'){g.fillStyle=col;g.font='bold '+size+'px sans-serif';g.fillText(t,85,y,910)}
rect(0,0,1080,1350,'#171925');line('PARALLEL CAREERS     /     05',100,30,'#88ede2');line(jobs[j][0],208,78)
ends.forEach((e,k)=>{let y=280+k*445,a=e.era?'#88ede2':'#ffcd77';rect(55,y,970,408,'#292c40');rect(55,y,10,408,a)
line((e.era?'2025':'1995')+'  →  '+e.year+'    /    '+e.age+' 歲',y+68,40,a)
line(e.title,y+158,60)
line('離職前月薪 '+fmt(e.pay)+'    淨資產 '+fmt(e.net),y+255,36)
line(e.badges.join('  ·  '),y+345,34,a)})
if(ends.length===1)line('換個年代，你會把本領傳給誰？',930,53)
line('職涯選擇器    /    虛構人生模擬    ·    Career Selector',1260,30)
let link=document.createElement('a');link.href=c.toDataURL();link.download='Career-Selector.png';link.click()}
root.api={chance,sideStory,wrap,asset(x){f.asset=+x;save();annual()},fork,home,resume,start,begin,choose,decide,tick,share,randomJob(){j=(j+1+pick(jobs.length-1))%jobs.length;home()},selectJob(value){j=+value}}
j=pick(jobs.length);home()

 }
}
if(!customElements.get('career-lab'))customElements.define('career-lab',CareerLab)
