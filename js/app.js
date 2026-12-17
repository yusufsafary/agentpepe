
const burger=document.getElementById('burger'),panel=document.getElementById('panel');
if(burger)burger.addEventListener('click',()=>{const o=panel.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
const prog=document.getElementById('progress'),topBtn=document.getElementById('toTop');
addEventListener('scroll',()=>{const h=document.documentElement;const p=h.scrollTop/(h.scrollHeight-h.clientHeight||1);prog.style.width=(p*100)+'%';topBtn.style.display=h.scrollTop>600?'block':'none'},{passive:true});
topBtn.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
addEventListener('DOMContentLoaded',()=>{if(window.renderGame)renderGame()});
function evmValid(a){return /^0x[0-9a-fA-F]{40}$/.test(a.trim())}
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
const districts=['睡莲浅滩','蘑菇岸','螺旋深水'];
const verdicts=['蝌蚪特工','池塘佩佩','情绪叛逆者','宇宙佩佩'];
const STAGES=['蝌蚪伙伴','池塘佩佩','情绪叛逆者','宇宙佩佩'];
const STAGE_AT=[0,100,300,700];
const MISSION_POOL=[['feed','喂佩佩吃睡莲籽','点一次喂食，让心情涨起来。'],['chat','陪佩佩聊一句','点一次聊天，听它吐槽钱包。'],['play','陪佩佩跳荷叶','点一次玩耍，消耗一点精力。'],['wallet','查看钱包心情','在钱包心情页读取一次余额。'],['mood','猜今日池塘情绪','在每日任务页点选一种情绪。'],['share','分享佩佩简介','复制简介，发给一位朋友。']];
function today(){return new Date().toISOString().slice(0,10)}
function loadState(){try{return JSON.parse(localStorage.getItem('agentpepe-companion-v1'))}catch(e){return null}}
function saveState(st){localStorage.setItem('agentpepe-companion-v1',JSON.stringify(st))}
function freshState(agent,wallet){const h=hash(wallet+today());return{agent:agent,wallet:wallet,points:0,mood:45+h%45,energy:40+(h>>3)%55,day:today(),done:[],acts:{},speech:'呱！我是住在你钱包里的佩佩。今天陪我玩，顺便看看你的钱包。'}}
function ensureDay(st){if(st.day!==today()){const h=hash(st.wallet+today());st.day=today();st.done=[];st.acts={};st.mood=45+h%45;st.energy=40+(h>>3)%55;st.speech='新的一天，新的心情。每日任务已刷新，呱！'}return st}
function stageOf(points){let i=0;STAGE_AT.forEach((at,k)=>{if(points>=at)i=k});return i}
function dailyMissions(st){const h=hash(st.wallet+today());const idx=[0,1,2,3,4,5].sort((a,b)=>hash(today()+a+st.wallet)-hash(today()+b+st.wallet));return idx.slice(0,3).map(i=>MISSION_POOL[i])}
function say(st,msg){st.speech=msg}
window.renderGame=function(){const st=loadState();const has=!!st;
 document.querySelectorAll('[data-game-name]').forEach(e=>e.textContent=has?st.agent:'尚未登录');
 document.querySelectorAll('[data-game-stage]').forEach(e=>e.textContent=has?STAGES[stageOf(st.points)]:'蝌蚪伙伴');
 document.querySelectorAll('[data-game-points]').forEach(e=>e.textContent=has?st.points:0);
 document.querySelectorAll('[data-game-speech]').forEach(e=>e.textContent=has?st.speech:'用智能体登录，我就住进你的钱包。呱！');
 document.querySelectorAll('[data-game-mood]').forEach(e=>e.style.width=(has?st.mood:50)+'%');
 document.querySelectorAll('[data-game-mood-num]').forEach(e=>e.textContent=(has?st.mood:50)+' / 100');
 document.querySelectorAll('[data-game-energy]').forEach(e=>e.style.width=(has?st.energy:50)+'%');
 document.querySelectorAll('[data-game-energy-num]').forEach(e=>e.textContent=(has?st.energy:50)+' / 100');
 const img=document.getElementById('pepeImg');if(img&&has)img.src='/img/class-'+stageOf(st.points)+'.jpg?v=7';
 const box=document.getElementById('missions');
 if(box){if(!has){box.innerHTML='<div class="out">先在上方用智能体登录，每日任务随即出现。</div>'}
 else{box.innerHTML=dailyMissions(st).map(m=>{const done=st.done.includes(m[0]);
  return '<div class="mission'+(done?' done':'')+'"><div><b>'+m[1]+'</b><span>'+m[2]+' · +20 积分</span></div><button class="btn '+(done?'':'yel')+' sm" '+(done?'disabled':'')+' onclick="completeMission(\''+m[0]+'\')">'+(done?'已完成':'完成任务')+'</button></div>'}).join('')}}
 const out=document.getElementById('loginOut');
 if(out&&has)out.innerHTML='已登录：<b>'+st.agent+'</b> · '+st.wallet.slice(0,6)+'…'+st.wallet.slice(-4)+' · 阶段 <b>'+STAGES[stageOf(st.points)]+'</b> · 积分 <b>'+st.points+'</b><br>档案保存在本浏览器。积分仅为游戏记录，不承诺奖励。'};
window.loginAgent=function(){const nameEl=document.getElementById('agentName');const wEl=document.getElementById('wallet');
 const agent=(nameEl&&nameEl.value.trim())||'佩佩智能体';const wallet=wEl?wEl.value.trim():'';
 const out=document.getElementById('loginOut');
 if(!evmValid(wallet)){if(out)out.innerHTML='请输入有效的 Robinhood Chain 地址，格式为 0x 加 40 位十六进制字符。本站绝不索要助记词或私钥。';return}
 let st=loadState();
 if(!st||st.wallet.toLowerCase()!==wallet.toLowerCase())st=freshState(agent,wallet);else st.agent=agent;
 st=ensureDay(st);saveState(st);renderGame();
 if(out)out.innerHTML='登录成功：<b>'+st.agent+'</b> 的佩佩已住进钱包。心情 <b>'+st.mood+'</b>，精力 <b>'+st.energy+'</b>。'};
function act(kind){let st=loadState();const out=document.getElementById('loginOut');
 if(!st){if(out)out.innerHTML='先用智能体登录，再陪佩佩玩。';return}
 st=ensureDay(st);st.acts[kind]=(st.acts[kind]||0)+1;
 if(st.acts[kind]>3){say(st,'今天已经够啦，明天再来。呱！');saveState(st);renderGame();return}
 const lines={feed:['睡莲籽真香。心情涨了，钱包也顺眼了。','再来一颗？开玩笑的，留点给明天。','吃饱的佩佩，看什么迷因都顺眼。'],
 chat:['你的钱包今天很安静，安静得像没睡醒的池塘。','记住：先看官方链接，再谈迷因。','我住在钱包里，所以我什么都看见了。呱。'],
 play:['荷叶跳跃成功！精力消耗，心情拉满。','差点掉进水里，刺激。','跳完这一轮，我感觉能读懂所有迷因。']};
 if(kind==='feed'){st.mood=Math.min(100,st.mood+12);st.energy=Math.min(100,st.energy+6)}
 if(kind==='chat'){st.mood=Math.min(100,st.mood+6)}
 if(kind==='play'){st.mood=Math.min(100,st.mood+10);st.energy=Math.max(0,st.energy-14)}
 st.points+=5;say(st,lines[kind][(st.acts[kind]-1)%3]);saveState(st);renderGame()}
window.feedPepe=function(){act('feed')};window.chatPepe=function(){act('chat')};window.playPepe=function(){act('play')};
window.completeMission=function(id){let st=loadState();if(!st)return;st=ensureDay(st);
 if(st.done.includes(id))return;st.done.push(id);st.points+=20;st.mood=Math.min(100,st.mood+8);
 say(st,'任务完成，+20 积分。离下一阶段又近一步，呱！');saveState(st);renderGame()};
window.walletMood=async function(){const wEl=document.getElementById('wallet');const out=document.getElementById('walletOut');
 let st=loadState();const wallet=(wEl&&wEl.value.trim())||(st&&st.wallet)||'';
 if(!evmValid(wallet)){out.innerHTML='请输入有效的 Robinhood Chain 地址。本站只读取公开余额，绝不索要助记词或私钥。';return}
 out.innerHTML='佩佩正在探头看你的钱包…';
 try{const res=await fetch('https://rpc.mainnet.chain.robinhood.com',{method:'POST',headers:{'content-type':'application/json'},
  body:JSON.stringify([{jsonrpc:'2.0',id:1,method:'eth_getBalance',params:[wallet,'latest']},{jsonrpc:'2.0',id:2,method:'eth_getTransactionCount',params:[wallet,'latest']}])});
  const data=await res.json();const bal=Number(BigInt(data[0].result))/1e18;const nonce=parseInt(data[1].result,16);
  let comment;if(bal===0)comment='钱包空空，池塘也空空。先别急，陪我玩任务，机会慢慢来。';
  else if(bal<0.001)comment='只有一点点 ETH，像池塘边的一滴水。省着点用，呱。';
  else if(bal<0.01)comment='有点底子了。迷因机会来之前，先核对官方链接。';
  else if(bal<0.1)comment='钱包挺精神。记住仓位管理，别让情绪替你下单。';
  else comment='大钱包！佩佩肃然起敬。越有钱越要冷静，仿冒代币最爱盯大钱包。';
  out.innerHTML='佩佩说：<b>'+comment+'</b><br>Robinhood Chain 余额：<b>'+bal.toFixed(6)+' ETH</b> · 已发送交易：<b>'+nonce+'</b>';
  if(st){st=ensureDay(st);say(st,comment);saveState(st);renderGame()}
 }catch(e){out.innerHTML='链上读取失败，佩佩没看清钱包。稍后再试，或检查网络。'}};
window.calcHolder=function(){const n=parseFloat(document.getElementById('hold').value||'0');const out=document.getElementById('calcOut');
 if(!(n>0)){out.innerHTML='请输入大于零的 $APEPE 数量。';return}
 out.innerHTML='持仓预览 <b>'+n.toLocaleString('zh-CN')+' $APEPE</b>。高级心情与任务加成的门槛将在发行后锁定，预览不承诺权益。'};
window.pickZone=function(el,name,energy){document.querySelectorAll('.zone').forEach(z=>z.style.outline='');el.style.outline='4px solid #ccff00';
 const out=document.getElementById('zoneOut');if(out)out.innerHTML='<b>'+name+'</b> · 池塘情绪能量 <b>'+energy+'</b> · 情绪高涨的日子，佩佩心情涨得更快。每日任务每天 00:00 UTC 刷新。'};
window.filterReg=function(q){q=q.toLowerCase();document.querySelectorAll('#regRows .row').forEach(r=>{r.style.display=r.textContent.toLowerCase().includes(q)?'':'none'})};
window.copySummary=function(){const t='AgentPepe：住在你钱包里的佩佩伙伴。用智能体登录，陪它玩心情、等级与每日任务，顺便听它吐槽你的钱包。$APEPE 将通过 Orynth 在 Robinhood Chain 发行。agentpepe.fun · x.com/agenticpepe';
 navigator.clipboard&&navigator.clipboard.writeText(t);const o=document.getElementById('copyOut');if(o)o.innerHTML='简介已复制：<b>'+t+'</b>'};
window.checkSwap=function(){const v=document.getElementById('swapAddr').value.trim();const out=document.getElementById('swapOut');
 if(!v){out.innerHTML='请粘贴代币地址进行检查。';return}
 out.innerHTML='⚠️ $APEPE 尚未发行，官方合约尚不存在。任何声称官方的地址均为仿冒，请勿购买。';};
