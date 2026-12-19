"use strict";
/* Sufian All-in-One — merged hub (LinkShield BD stays separate) */
function escapeHtml(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
var OFFICIAL=["store.epicgames.com","store.steampowered.com","gog.com","primegaming.amazon.com","bkash.com","nagad.com.bd"];
function checkGameLink(raw){
  var input=String(raw||"").trim(); if(!input) return{score:0,level:"ok",reasons:["Enter a link first."]};
  var score=0,reasons=[],u;
  try{u=new URL(/^[a-z][a-z0-9+.-]*:/i.test(input)?input:"https://"+input);}catch(e){return{score:70,level:"high",reasons:["This does not look like a valid link."]};}
  if(u.protocol==="javascript:"||u.protocol==="data:"){score+=100;reasons.push("Dangerous link type.");}
  var host=u.hostname.toLowerCase();
  if(u.username||u.password){score+=60;reasons.push("Link hides the real site behind an @ trick.");}
  if(/^\d+\.\d+\.\d+\.\d+$/.test(host)){score+=50;reasons.push("Raw IP address instead of a store name.");}
  if(host.indexOf("xn--")===0||host.indexOf(".xn--")>-1){score+=40;reasons.push("Punycode lookalike domain.");}
  if(/\.(apk|exe|scr|bat)$/i.test(u.pathname)){score+=60;reasons.push("Downloads an app/file directly.");}
  var brands=["bkash","nagad","rocket","epicgames","steam","roblox","freefire","pubg"];
  var official=OFFICIAL.some(function(d){return host===d||host.endsWith("."+d);});
  brands.forEach(function(b){ if(host.indexOf(b)>-1&&!official){score+=45;reasons.push("Uses the name '"+b+"' but is not the official site.");} });
  if(/(free|prize|gift|claim|winner|bonus)/i.test(host+u.pathname)&&!official){score+=25;reasons.push("Prize/free bait wording.");}
  if(["bit.ly","tinyurl.com","t.co","cutt.ly"].indexOf(host)>-1){score+=30;reasons.push("Shortened link hides destination.");}
  if(official&&!u.username){score=0;reasons=["Official store/site domain. Still check you are signed in on the real site."];}
  score=Math.min(100,score);
  return{score:score,level:score>=60?"high":score>=30?"caution":"ok",reasons:reasons.length?reasons:["No obvious red flags. Still be careful."]};
}
function gradePoint(mark){mark=Number(mark);if(mark>=80)return 5;if(mark>=70)return 4;if(mark>=60)return 3.5;if(mark>=50)return 3;if(mark>=40)return 2;if(mark>=33)return 1;return 0;}
function calcGPA(marks){var list=(marks||[]).map(Number).filter(function(m){return isFinite(m)&&m>=0&&m<=100;});if(!list.length)return 0;var sum=list.reduce(function(a,m){return a+gradePoint(m);},0);return Math.round((sum/list.length)*100)/100;}
function studyRoutine(hours){hours=Math.max(1,Math.min(8,Number(hours)||2));var blocks=[];var mins=hours*60;var n=Math.max(1,Math.floor(mins/60));for(var i=0;i<n;i++){blocks.push({study:50,break:10});}return{blocks:blocks,totalStudy:n*50,note:"Friday: keep it light, revise only."};}
function triage(kind,sign){
  var table={
    leaf:{yellow:"Possible nutrient shortage or over-watering. Check soil moisture, avoid extra fertiliser, show a clear photo to the local agriculture officer.",spots:"Possible fungal/bacterial leaf disease. Remove badly affected leaves, avoid wetting leaves, confirm with agriculture officer before any spray."},
    poultry:{sick:"Isolate sick birds, keep clean water, contact a registered veterinary doctor quickly. Do not guess medicine or dose.",egg:"Check feed, calcium, light and stress. If it continues, ask a veterinary doctor."},
    soil:{dry:"Mulch, water in the morning, check for cracks. Confirm irrigation need with local officer.",wet:"Improve drainage, avoid walking on wet soil, watch roots for rot."}
  };
  var msg=(table[kind]&&table[kind][sign])||"Observe carefully and ask a local agriculture officer / veterinary doctor.";
  return{advice:msg,safeguard:"This is general guidance, not a diagnosis. Never use medicine/dose from an app."};
}
var HOPE_PROJECTS=[
["AmarElaka AI","Civic"],["LifePilot AI","Education"],["Track, Save & Grow / Smart Spend","Finance"],["Hidecraft Pro Clicker","Education"],["Fixit AI","Civic"],["Smart Electricity Consumption Transparency","Civic"],["HopeLink AI","Community"],["Jhuli","Finance"],["NAGORIK AI","Civic"],["AI Digital Safety Assistant","Community"],["Asha AI","Health"],["Bhasha Shonod","Education"],["History Through Artworks","Education"],["Bodhipatra","Education"],["RU Informer AI","Education"],["ProxRoll","Finance"],["SHUNAO AI","Accessibility"],["ChemAssist AI","Education"],["RoadEye AI","Civic"],["SafeWork AI","Community"],["PoultryMedix","Agriculture"],["KrishiSense","Agriculture"],["HydroLens","Agriculture"],["Bhumi Bondhu","Agriculture"],["Terrava","Agriculture"],["Rice AI Doctor","Agriculture"],["AgroLeaf AI","Agriculture"],["Poth Dekhao","Accessibility"],["SignTalk","Accessibility"]
].map(function(p){return{name:p[0],category:p[1]};});
function filterProjects(q,cat){q=String(q||"").toLowerCase();return HOPE_PROJECTS.filter(function(p){return(!cat||cat==="All"||p.category===cat)&&p.name.toLowerCase().indexOf(q)>-1;});}
function genPassword(len,opts){
  len=Math.max(8,Math.min(64,Number(len)||16));opts=opts||{};
  var sets=["abcdefghijklmnopqrstuvwxyz","ABCDEFGHIJKLMNOPQRSTUVWXYZ","0123456789"];
  if(opts.symbols!==false)sets.push("!@#$%^&*()-_=+");
  var all=sets.join(""),out=[];
  function rnd(n){var a=new Uint32Array(1);(typeof crypto!=="undefined"?crypto:require("crypto").webcrypto).getRandomValues(a);return a[0]%n;}
  sets.forEach(function(s){out.push(s[rnd(s.length)]);});
  while(out.length<len)out.push(all[rnd(all.length)]);
  for(var i=out.length-1;i>0;i--){var j=rnd(i+1);var t=out[i];out[i]=out[j];out[j]=t;}
  return out.slice(0,len).join("");
}
function expenseTotal(list){return (list||[]).reduce(function(a,e){return a+(Number(e.amount)||0);},0);}
function typingWpm(chars,seconds){if(!seconds)return 0;return Math.round((chars/5)/(seconds/60));}
function shuffle(arr,rnd){var a=arr.slice();rnd=rnd||Math.random;for(var i=a.length-1;i>0;i--){var j=Math.floor(rnd()*(i+1));var t=a[i];a[i]=a[j];a[j]=t;}return a;}

if(typeof module!=="undefined"&&module.exports){module.exports={escapeHtml:escapeHtml,checkGameLink:checkGameLink,calcGPA:calcGPA,gradePoint:gradePoint,studyRoutine:studyRoutine,triage:triage,filterProjects:filterProjects,HOPE_PROJECTS:HOPE_PROJECTS,genPassword:genPassword,expenseTotal:expenseTotal,typingWpm:typingWpm,shuffle:shuffle};}

/* ---------- Browser UI ---------- */
if(typeof document!=="undefined"){
var $=function(id){return document.getElementById(id);};
var store={get:function(k,d){try{var v=localStorage.getItem("aio-"+k);return v?JSON.parse(v):d;}catch(e){return d;}},set:function(k,v){try{localStorage.setItem("aio-"+k,JSON.stringify(v));}catch(e){}}};
var lang=store.get("lang","en");
var I18N={en:{tag:"All my projects in one place — LinkShield BD stays separate.",privacy:"Privacy: your data stays in this browser only. No tracking, no account."},
bn:{tag:"আমার সব প্রজেক্ট এক জায়গায় — LinkShield BD আলাদা থাকবে।",privacy:"গোপনীয়তা: আপনার তথ্য শুধু এই ব্রাউজারেই থাকে। কোনো ট্র্যাকিং নেই, অ্যাকাউন্ট নেই।"}};
function applyLang(){$("tagline").textContent=I18N[lang].tag;$("privacy").textContent=I18N[lang].privacy;$("langBtn").textContent=lang==="en"?"বাংলা":"English";document.documentElement.lang=lang==="bn"?"bn":"en";}
$("langBtn").addEventListener("click",function(){lang=lang==="en"?"bn":"en";store.set("lang",lang);applyLang();});applyLang();
/* tabs */
var tabs=document.querySelectorAll("[data-tab]");
tabs.forEach(function(b){b.addEventListener("click",function(){tabs.forEach(function(x){x.setAttribute("aria-selected","false");});b.setAttribute("aria-selected","true");document.querySelectorAll(".panel").forEach(function(p){p.hidden=p.id!=="panel-"+b.dataset.tab;});window.scrollTo({top:0,behavior:"smooth"});});});
/* GameLoot */
$("glCheck").addEventListener("click",function(){var r=checkGameLink($("glInput").value);$("glResult").innerHTML="<strong>"+escapeHtml(r.level.toUpperCase())+" · "+r.score+"/100</strong><ul>"+r.reasons.map(function(x){return"<li>"+escapeHtml(x)+"</li>";}).join("")+"</ul>";});
/* ShikhaPath */
$("gpaBtn").addEventListener("click",function(){var marks=$("gpaInput").value.split(/[,\s]+/).filter(Boolean);$("gpaResult").textContent="GPA: "+calcGPA(marks).toFixed(2)+" ("+marks.length+" subjects)";});
$("routineBtn").addEventListener("click",function(){var r=studyRoutine($("routineHours").value);$("routineResult").innerHTML=r.blocks.map(function(b,i){return"Block "+(i+1)+": study "+b.study+" min, break "+b.break+" min";}).join("<br>")+"<br>"+escapeHtml(r.note);});
/* ElakaReport */
function renderReports(){var list=store.get("reports",[]);$("reportList").innerHTML=list.length?list.map(function(r){return"<li><strong>"+escapeHtml(r.category)+"</strong> — "+escapeHtml(r.area)+": "+escapeHtml(r.desc)+" <em>("+escapeHtml(r.status)+")</em></li>";}).join(""):"<li>No reports yet.</li>";}
$("reportBtn").addEventListener("click",function(){var list=store.get("reports",[]);list.unshift({category:$("repCat").value,area:$("repArea").value.trim(),desc:$("repDesc").value.trim(),status:"Saved on device"});store.set("reports",list.slice(0,50));renderReports();});renderReports();
/* KrishiSathi */
$("krishiBtn").addEventListener("click",function(){var r=triage($("krishiKind").value,$("krishiSign").value);$("krishiResult").innerHTML=escapeHtml(r.advice)+"<br><strong>"+escapeHtml(r.safeguard)+"</strong>";});
/* Hope Atlas */
function renderHope(){var list=filterProjects($("hopeQ").value,$("hopeCat").value);$("hopeList").innerHTML=list.map(function(p){return"<li><strong>"+escapeHtml(p.name)+"</strong> · "+escapeHtml(p.category)+"</li>";}).join("")||"<li>No match.</li>";$("hopeCount").textContent=list.length+" projects";}
$("hopeQ").addEventListener("input",renderHope);$("hopeCat").addEventListener("change",renderHope);renderHope();
/* Memory game */
var memState={open:[],matched:0,moves:0};
function newMemory(){var icons=["🍎","🚀","🐱","⚽","🎮","🌙"];var deck=shuffle(icons.concat(icons));memState={open:[],matched:0,moves:0};$("memGrid").innerHTML="";deck.forEach(function(icon){var b=document.createElement("button");b.className="card";b.textContent="?";b.dataset.icon=icon;b.setAttribute("aria-label","memory card");b.addEventListener("click",function(){if(b.disabled||memState.open.length>=2||b.textContent!=="?")return;b.textContent=icon;memState.open.push(b);if(memState.open.length===2){memState.moves++;var a=memState.open[0],c=memState.open[1];if(a.dataset.icon===c.dataset.icon){a.disabled=c.disabled=true;memState.matched++;memState.open=[];$("memStatus").textContent="Moves: "+memState.moves+" · Pairs: "+memState.matched+"/6"+(memState.matched===6?" · You win! 🎉":"");}else{setTimeout(function(){a.textContent=c.textContent="?";memState.open=[];},650);$("memStatus").textContent="Moves: "+memState.moves;}}});$("memGrid").appendChild(b);});$("memStatus").textContent="Moves: 0";}
$("memNew").addEventListener("click",newMemory);newMemory();
/* Typing */
var typeStart=0;var sentence="The quick brown fox jumps over the lazy dog near the river bank.";
$("typeText").textContent=sentence;
$("typeInput").addEventListener("input",function(){if(!typeStart)typeStart=Date.now();var v=$("typeInput").value;var correct=0;for(var i=0;i<v.length;i++)if(v[i]===sentence[i])correct++;var sec=(Date.now()-typeStart)/1000;$("typeResult").textContent="WPM: "+typingWpm(correct,sec)+" · Accuracy: "+(v.length?Math.round(correct/v.length*100):100)+"%";});
$("typeReset").addEventListener("click",function(){$("typeInput").value="";typeStart=0;$("typeResult").textContent="Start typing…";});
/* Gift card */
$("giftBtn").addEventListener("click",function(){$("giftPreview").innerHTML="<div class='gift'><div>🎁</div><h3>"+escapeHtml($("giftTo").value||"Dear friend")+"</h3><p>"+escapeHtml($("giftMsg").value||"Best wishes!")+"</p><p>— "+escapeHtml($("giftFrom").value||"Sufian")+"</p></div>";});
/* StudyMate */
function renderTasks(){var list=store.get("tasks",[]);$("taskList").innerHTML=list.length?list.map(function(t,i){return"<li><label><input type='checkbox' data-i='"+i+"' "+(t.done?"checked":"")+"> "+escapeHtml(t.title)+"</label></li>";}).join(""):"<li>No tasks yet.</li>";$("taskList").querySelectorAll("input").forEach(function(c){c.addEventListener("change",function(){var l=store.get("tasks",[]);l[Number(c.dataset.i)].done=c.checked;store.set("tasks",l);});});}
$("taskBtn").addEventListener("click",function(){var v=$("taskInput").value.trim();if(!v)return;var l=store.get("tasks",[]);l.push({title:v,done:false});store.set("tasks",l);$("taskInput").value="";renderTasks();});renderTasks();
/* Weather */
$("weatherBtn").addEventListener("click",function(){var city=$("weatherCity").value.trim();if(!city)return;$("weatherResult").textContent="Loading…";
fetch("https://geocoding-api.open-meteo.com/v1/search?count=1&name="+encodeURIComponent(city)).then(function(r){return r.json();}).then(function(g){
if(!g.results||!g.results.length){$("weatherResult").textContent="City not found.";return;}
var p=g.results[0];
return fetch("https://api.open-meteo.com/v1/forecast?current=temperature_2m,relative_humidity_2m,wind_speed_10m&latitude="+p.latitude+"&longitude="+p.longitude).then(function(r){return r.json();}).then(function(w){
$("weatherResult").innerHTML="<strong>"+escapeHtml(p.name)+", "+escapeHtml(p.country||"")+"</strong><br>Temperature: "+escapeHtml(w.current.temperature_2m)+"°C · Humidity: "+escapeHtml(w.current.relative_humidity_2m)+"% · Wind: "+escapeHtml(w.current.wind_speed_10m)+" km/h";});
}).catch(function(){$("weatherResult").textContent="Weather could not be loaded. Check internet.";});});
/* Password */
$("pwBtn").addEventListener("click",function(){$("pwOut").value=genPassword($("pwLen").value,{symbols:$("pwSym").checked});});
$("pwCopy").addEventListener("click",function(){if($("pwOut").value&&navigator.clipboard)navigator.clipboard.writeText($("pwOut").value);});
/* Expenses */
function renderExp(){var list=store.get("expenses",[]);$("expList").innerHTML=list.length?list.map(function(e){return"<li>"+escapeHtml(e.name)+" — ৳"+escapeHtml(e.amount)+"</li>";}).join(""):"<li>No expenses yet.</li>";$("expTotal").textContent="Total: ৳"+expenseTotal(list);}
$("expBtn").addEventListener("click",function(){var name=$("expName").value.trim(),amt=Number($("expAmt").value);if(!name||!(amt>0))return;var l=store.get("expenses",[]);l.unshift({name:name,amount:amt});store.set("expenses",l.slice(0,100));renderExp();});renderExp();
/* Flappy mini canvas */
var fl={y:80,v:0,score:0,run:false,pipeX:320,gap:70};
function drawFlappy(){var c=$("flappyCanvas"),x=c.getContext("2d");x.fillStyle="#111";x.fillRect(0,0,360,200);x.fillStyle="#e11";x.fillRect(fl.pipeX,0,40,fl.gap);x.fillRect(fl.pipeX,fl.gap+70,40,200);x.font="24px serif";x.fillText("🐔",40,fl.y);x.fillStyle="#fff";x.font="16px sans-serif";x.fillText("Score: "+fl.score,10,20);}
function flapStep(){if(!fl.run)return;fl.v+=0.35;fl.y+=fl.v;fl.pipeX-=2.4;if(fl.pipeX<-40){fl.pipeX=360;fl.gap=30+Math.random()*80;fl.score++;}
if(fl.y>195||fl.y<10||(fl.pipeX<65&&fl.pipeX>10&&(fl.y<fl.gap+18||fl.y>fl.gap+70))){fl.run=false;$("flappyStatus").textContent="Game over! Score: "+fl.score;drawFlappy();return;}
drawFlappy();requestAnimationFrame(flapStep);}
$("flappyStart").addEventListener("click",function(){fl={y:80,v:0,score:0,run:true,pipeX:320,gap:70};$("flappyStatus").textContent="Tap / press Space to flap";flapStep();});
$("flappyCanvas").addEventListener("click",function(){fl.v=-6;});
document.addEventListener("keydown",function(e){if(e.code==="Space"&&fl.run){e.preventDefault();fl.v=-6;}});
drawFlappy();
if("serviceWorker" in navigator){navigator.serviceWorker.register("sw.js").catch(function(){});}
}
