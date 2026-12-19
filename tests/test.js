const assert=require("assert");
const m=require("../app.js");
const fs=require("fs"),path=require("path");
let n=0;function ok(c,msg){assert.ok(c,msg);n++;}
// escapeHtml
ok(m.escapeHtml('<img src=x onerror="1">')==="&lt;img src=x onerror=&quot;1&quot;&gt;","escape");
// GameLoot checker
ok(m.checkGameLink("bkash-free-game.xyz").level==="high","fake bkash high");
ok(m.checkGameLink("https://store.epicgames.com/en-US/free-games").score===0,"official epic ok");
ok(m.checkGameLink("https://evil@store.epicgames.com/").score>=60,"@ trick");
ok(m.checkGameLink("javascript:alert(1)").score===100,"javascript scheme");
ok(m.checkGameLink("https://1.2.3.4/free").level==="high","raw ip");
ok(m.checkGameLink("").score===0,"empty");
// GPA
ok(m.calcGPA([85,75])===4.5,"gpa 4.5");
ok(m.calcGPA([])===0,"gpa empty");
ok(m.gradePoint(33)===1&&m.gradePoint(32)===0,"grade boundary");
// routine
ok(m.studyRoutine(3).blocks.length===3,"routine blocks");
ok(m.studyRoutine(99).blocks.length<=8,"routine cap");
// triage safeguard
ok(/not a diagnosis/.test(m.triage("poultry","sick").safeguard),"safeguard");
ok(m.triage("leaf","yellow").advice.length>10,"triage advice");
// Hope atlas
ok(m.HOPE_PROJECTS.length===29,"29 verified projects");
ok(m.filterProjects("krishi","All").length===1,"search");
ok(m.filterProjects("","Agriculture").length===7,"category filter");
// password
const pw=m.genPassword(20,{symbols:true});
ok(pw.length===20,"pw length");
ok(/[a-z]/.test(pw)&&/[A-Z]/.test(pw)&&/[0-9]/.test(pw),"pw classes");
ok(m.genPassword(4).length===8,"pw min length");
// expenses / typing / shuffle
ok(m.expenseTotal([{amount:100},{amount:"50"},{amount:"x"}])===150,"expense total");
ok(m.typingWpm(250,60)===50,"wpm");
ok(m.shuffle([1,2,3],()=>0).length===3,"shuffle");
// files / security
const html=fs.readFileSync(path.join(__dirname,"..","index.html"),"utf8");
const js=fs.readFileSync(path.join(__dirname,"..","app.js"),"utf8");
ok(!/\beval\s*\(/.test(js),"no eval");
ok((html.match(/rel="noopener noreferrer"/g)||[]).length>=8,"noopener links");
["gameloot","shikha","elaka","krishi","hope","shieldflow","games","tools","repos"].forEach(t=>ok(html.includes('data-tab="'+t+'"'),"tab "+t));
ok(html.includes("LinkShield BD stays separate")||html.includes("LinkShield BD remains"),"linkshield separate note");
ok(fs.existsSync(path.join(__dirname,"..","manifest.webmanifest")),"manifest");
ok(fs.existsSync(path.join(__dirname,"..","sw.js")),"sw");
const wf=fs.readFileSync(path.join(__dirname,"..",".github/workflows/test.yml"),"utf8");
ok(/actions\/checkout@[0-9a-f]{40}/.test(wf),"actions SHA pinned");
console.log("All "+n+" tests passed");
