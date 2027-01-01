const homes=['受薪家庭','家有空房','分攤家債','工程師家庭','老店第二代','果農家庭','富裕家庭','離鄉打拚']
const traits='工作狂 夜貓子 談判高手 節儉派 樂天派 愛冒險 老好人 社交達人 懷舊派 重感情 完美主義 技術迷 書蟲 好奇寶寶 點子王 自由工作者 生意人 慢活派 健走族 早睡派'.split(' ')
const tags='$$$HHRRRRRTTTTBBBHHH'
const names='阿哲 小岑 阿泰 佳琳 小安 老莫 秀娟 阿光 志豪 阿潔 佩珊 立文 子晴 欣怡 大熊'.split(' ')
const draw=n=>Math.floor(Math.random()*n)
function sample(list,n){
 const bag=[...list]
 return Array.from({length:n},()=>bag.splice(draw(bag.length),1)[0])
}
export const assets='平衡基金 定存組合 公債組合 金融股 電信股 食品股 全球指數 租賃基金 黃金 能源 航運 半導體 電動車 AI主題 新創股權'.split(' ')
export const spread=[1,.08,.25,.8,.55,.6,.95,1.05,1.15,1.3,1.45,1.55,1.7,2,2.4]
export function init(f,era,base){
 f.base=base||[draw(8),draw(20)]
 const [a,b]=f.base
 f.cash+=[0,2,-6,1,3,1,24,-2][a]
 f.side+=[0,.3,-.25,0,.1,.15,0,0][a]
 f.friend=names[draw(names.length)]
 f.body=75;f.joy=60;f.stress=25;f.link=[1,0,0,3,2,1,1,0][a];f.craft=0;f.biz=0;f.asset=0
 f.turn=0;f.pickLog=[];f.links={};f.outcomes=[]
 f.period=sample([...Array(30)].map((_,k)=>k+30*era),5)
 // Keep technology and historical references in plausible decades.
 if(!era)f.period=[[0,1,2,3,5,6,7,8,9],[4,10,11,12,14,15,16,17,18],[19,20,21,22,23,24],[13,25,26,27,28,29],[13,25,26,27,28,29]].reduce((acc,pool)=>[...acc,sample(pool.filter(x=>!acc.includes(x)),1)[0]],[])
 f.common=sample([...Array(30)].map((_,k)=>k+60),5)
 f.arcs=sample([...Array(30).keys()],4)
 f.plans=[['period','open0','common'],['open1','period','common','open2'],['period','close0','common','open3'],['close1','common','trade','period'],['close2','period','common','close3']]
 f.tip=homes[a]+' · 初始資金 '+f.cash+' 萬 · 家庭每月收支 '+f.side+' 萬。'+traits[b]+'讓「'+effects[tags[b]]+'」增強。'
}
export function meters(f){
 return '<div class="meter"><b>'+homes[f.base[0]]+' ／ '+traits[f.base[1]]+'</b><span>體力 '+f.body+'　壓力 '+f.stress+'　幸福 '+f.joy+'　人脈 '+f.link+'</span></div>'
}
export const effects={$:'外快',T:'專精',B:'副業',H:'休息',R:'人脈'}
const feedback={$:'現金 +2 萬，壓力 +6',T:'技術 +2，壓力 +3',B:'月收 +0.12 萬，體力 −4',H:'體力 +9，壓力 −10',R:'人脈 +2，幸福 +5'}
export function current(f,db,i,j,era){
 const token=f.plans[i][f.turn]
 if(!token)return
 let title,body,a,b,group='街角奇遇',type
 if(token==='period'||token==='common'){
  ;[title,body,a,b]=db.cards[f[token][i]]
  group=token==='period'?'時代側寫':'生活偶遇'
 }else if(token==='trade'){
  ;[title,body,a,b]=db.trades[j].slice(era*6)
  group='職業專案';a+='T';b+='R'
 }else{
  const arc=f.arcs[+token.at(-1)],row=db.threads[arc]
  if(token.startsWith('open')){
   ;[title,body,a,b]=row;group='故事的開端';a+='R';b+='T'
  }else{
   const old=f.links[arc]
   ;[body,a,b]=row.slice(old.k?7:4)
   title=row[0]+' · 回音';group='舊事重逢'
   body='「'+old.year+' 年，你選了『'+old.t+'』。」<br>'+body
   a+='B';b+='R'
  }
 }
 const opts=[a,b].map(x=>[x.slice(0,-1),feedback[x.at(-1)]+(x.at(-1)===tags[f.base[1]]?' · 天賦加成':''),false,x.at(-1)])
 return {token,title,body,opts,group}
}
export function take(f,c,k){
 const [label,,,tag]=c.opts[k],mult=tag===tags[f.base[1]]?2:1
 if(tag==='$'){f.cash+=2*mult;f.stress+=6}
 if(tag==='T'){f.craft+=2*mult;f.stress+=3}
 if(tag==='B'){f.side+=.12*mult;f.biz++;f.body-=4}
 if(tag==='H'){f.body+=9*mult;f.stress-=10;f.joy+=3}
 if(tag==='R'){f.link+=2*mult;f.joy+=5}
 if(c.token.startsWith('open'))f.links[f.arcs[+c.token.at(-1)]]={year:f.year,k,t:label}
 if(c.token.startsWith('close'))f.outcomes.push(c.title+' ／ '+label)
 if(c.token==='trade')f.trade=k
 f.tip=c.title+' · '+label+'。'+(mult===2?'天賦生效，主要收益加倍。':'')
 if(f.stress>=70){f.tip+=' 你累到把門禁卡貼上家門，請假休息花了 2 萬。';f.cash-=2;f.stress-=25;f.body-=8;f.joy-=10}
 for(let key of ['body','stress','joy'])f[key]=Math.max(0,Math.min(100,f[key]))
 f.turn++
 return c.title+' → '+label
}
export const specials=[
 ['週三只開半天','你拿積蓄開了一家只營業半天的小店。每週三老朋友會把椅子搬出來，坐到隔壁夜市收攤。終於沒有人催你翻桌。'],
 ['欠你一場退休宴','你替所有人帶過班，卻沒有一次在天亮前離開。退休宴那天你睡過了頭。醒來時，門外放著整桌打包的菜。'],
 ['沒有工號的合夥人','當年互相幫過忙的人輪流介紹客戶。你們把第一張訂單貼在牆上，旁邊寫著「不把人的名字換成座號」。'],
 ['第二份工作是教它道歉','平台寄來一包論件計酬的資料。你要替機器學會一百種委婉拒絕。第一筆就是你昨天求職時收到的回信。']
]
export function crossroads(f,n){
 return [['照原來的計畫走','由這些年的抉擇決定去向'],[f.trade?'把老夥伴找回來':'帶著自己的作品離開','回到那件改變你的委託'],['把電話留給'+f.friend,'人脈、體力、壓力和現金決定後續']]
}
export function resolve(f,j,n,db,id,text){
 if(f.last===1)return [16+j*2+n,db.trades[j][n*6+5]]
 if(f.last===2){
  const bright=f.link>=10&&f.body>=60&&f.stress<55&&f.cash>=0
  const idx=n*2+(bright?0:1)
  return [56+idx,f.friend+'打來的那個下午，'+specials[idx][1]]
 }
 return [id,text]
}

// One hidden ticket per run. Its result is fixed before the player sees it.
export const rare=[
 ['當年那塊田','你從前幫忙跑過一筆竹北土地交易。地主寄來一封只有地號的掛號信，說當年說好給你的介紹費，現在可選現金或零碎持分。','選現金',6,'接受持分',80,-3,'持分剛好是建案的出入口。','持分只有排水溝那麼寬，整理還花了一筆錢。'],
 ['那家公司做電玩','翻到一張九〇年代的舊合約，當時有家做繪圖晶片的小公司請你替展場救火。對方名片上印著 NVIDIA，結帳時可以選一小包股票。','拿鐘點費',2,'追查當年的股票',64,0,'當年的股票結算後，你再也沒說過打電動沒前途。','你記得名片放在哪，股票憑證就沒這麼幸運。'],
 ['一顆墊桌腳的硬碟','你想起當初挖過 Bitcoin 的那台電腦。硬碟被媽媽拿來墊餐桌，弟弟說有一半時間餐桌是他的。','整顆送回收',.01,'付費救資料',128,-2,'資料還在。你替媽媽換了新餐桌，弟弟也換了一張。','救回四千張桌布和一套失效的防毒軟體。'],
 ['只跑過一趟山路','朋友拿當年那台 Supra 來抵人情債。車庫門一開，你發現「只跑一趟」的意思是回程用拖車。','拆賣零件',7,'合資修復後拍賣',76,-18,'失聯多年的原車主在拍賣場把車買了回去。','修好引擎才發現車身號碼對不上，整台成了展示教具。'],
 ['限量初版','抽屜裡翻到一盒從來沒拆過的電玩。收藏家要你證明盒子裡真的有遊戲，但拆封價格就會掉。','整盒賣掉',5,'陪他現場拆封',30,0,'裡面有當年製作人的親筆塗鴉。','打開來是你媽收好的發票，還全都沒中。'],
 ['買你的童年','一家 AI 公司出錢買家裡三十年的錄影，打算生成「每個人都曾有過的暑假」。','保留母帶',0,'只授權一段空景',16,-2,'那段午後雷雨成了全球熱門桌布。','遠方傳來舅舅唱歌的聲音，你又付費請人消音。'],
 ['雲端房東','樓下資料中心招募算力小房東。說明會的冷氣壞了，台上說這就是需求旺盛的證據。','領出席費',.2,'合資一個機櫃',9,-18,'機房被收購，你在斷電前拿到最後一筆租金。','你第一次看到電費比二手設備還貴。'],
 ['我的臉在上班','你在車站看見自己的合成分身同時代言防禿和洗髮精。兩家公司互相指控對方盜用。','請兩家下架',0,'談一筆統一授權',14,-4,'廣告保留了你的臉，順便替你補齊髮際線。','兩家其實是同一間空殼公司。你只拿回四箱洗髮精。'],
 ['股東的勝利','公司每公布一次裁員計畫，員工信箱就收到券商寄來的賀卡。這次人資會議室貼上了你部門的代號。','兌現手上獎勵',3,'再等一次公告',18,-9,'你在投資帳戶裡領到了人生第一筆裁員紅利。','公司連發公告的人都裁掉了。股票停止交易。'],
 ['付費證明你是真人','徵才網站推出真人認證。你排隊兩小時，櫃台叫你當場說一件這輩子最後悔的事。','拒絕認證',0,'說出那句話',6,-1,'考官哭了。你接到一份寫真人面試題的短約。','系統說故事太工整，疑似生成內容。認證費恕不退還。']
]
