
const burger=document.getElementById('burger'),panel=document.getElementById('panel');
if(burger)burger.addEventListener('click',()=>{const o=panel.classList.toggle('open');burger.setAttribute('aria-expanded',o)});
const prog=document.getElementById('progress'),topBtn=document.getElementById('toTop');
addEventListener('scroll',()=>{const h=document.documentElement;const p=h.scrollTop/(h.scrollHeight-h.clientHeight||1);prog.style.width=(p*100)+'%';topBtn.style.display=h.scrollTop>600?'block':'none'},{passive:true});
topBtn.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
function evmValid(a){return /^0x[0-9a-fA-F]{40}$/.test(a.trim())}
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0}
const districts=['睡莲浅滩','蘑菇岸','螺旋深水'];
const verdicts=['蝌蚪特工','池塘佩佩','情绪叛逆者','宇宙佩佩'];
window.checkWallet=function(){const v=document.getElementById('wallet').value.trim();const out=document.getElementById('checkOut');
 if(!evmValid(v)){out.innerHTML='请输入有效的 BNB Chain 地址，格式为 0x 加 40 位十六进制字符。';return}
 const h=hash(v);out.innerHTML='池塘区域预览：<b>'+districts[h%3]+'</b> · 情绪能量 <b>'+(h%100)+'</b> · 进化路线 <b>'+verdicts[h%4]+'</b><br>仅供预览，不承诺名额。$APEPE 发行后的持币快照决定免费白名单。'};
window.calcWL=function(){const n=parseFloat(document.getElementById('hold').value||'0');const out=document.getElementById('calcOut');
 if(!(n>0)){out.innerHTML='请输入大于零的 $APEPE 数量。';return}
 out.innerHTML='持仓 <b>'+n.toLocaleString('zh-CN')+' $APEPE</b>。免费白名单门槛将在快照前锁定，分配数量将在铸造前锁定。预览计算不承诺名额。'};
window.pickZone=function(el,name,energy){document.querySelectorAll('.zone').forEach(z=>z.style.outline='');el.style.outline='4px solid #f0b90b';
 const out=document.getElementById('zoneOut');if(out)out.innerHTML='<b>'+name+'</b> · 池塘情绪能量 <b>'+energy+'</b> · 情绪高涨的日子，栖息于此的佩佩进化更快。池塘封印每天 00:00 UTC 重置。'};
window.filterReg=function(q){q=q.toLowerCase();document.querySelectorAll('#regRows .row').forEach(r=>{r.style.display=r.textContent.toLowerCase().includes(q)?'':'none'})};
window.copySummary=function(){const t='AgentPepe：BNB Chain 上一座活着的迷因池塘。佩佩 NFT 随每日池塘情绪进化，在 OpenSea 铸造。$APEPE 通过 Flap 发行，持币者免费白名单铸造，公开铸造随后开启。agentpepe.fun · x.com/agenticpepe';
 navigator.clipboard&&navigator.clipboard.writeText(t);const o=document.getElementById('copyOut');if(o)o.innerHTML='简介已复制：<b>'+t+'</b>'};
window.checkSwap=function(){const v=document.getElementById('swapAddr').value.trim();const out=document.getElementById('swapOut');
 if(!v){out.innerHTML='请粘贴代币地址进行检查。';return}
 out.innerHTML='官方 $APEPE 合约：<b>尚未发行</b>。今天任何自称 AgentPepe 的在售代币都是仿冒品。Flap 发行后官方池子才会开启。'};
