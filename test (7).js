
const fs=require("fs"),path=require("path");
const html=fs.readFileSync(path.join(__dirname,"demo.html"),"utf8");
const core=html.split("/*CORE-START*/")[1].split("/*CORE-END*/")[0];
const m={exports:{}};new Function("module","exports",core)(m,m.exports);
const C=m.exports;let pass=0,fail=0;const failures=[];
function check(name,cond,detail){if(cond){pass++;}else{fail++;failures.push(name+(detail?" :: "+detail:""));} }
function report(label){console.log(label+": "+pass+" passed, "+fail+" failed");failures.forEach(f=>console.log("  FAIL "+f));if(fail>0)process.exitCode=1;}

let r=C.parseMinutes("佐藤さんが12/20までに料金表を更新する");
check("例文抽出",r.tasks.length===1&&r.tasks[0].person==="佐藤"&&r.tasks[0].date==="12/20"&&r.tasks[0].work.indexOf("料金表")>=0,JSON.stringify(r.tasks));
r=C.parseMinutes("誰かがなるべく早く資料を直す");
check("曖昧は要確認",r.tasks.length===1&&r.tasks[0].ambiguous.length>0,JSON.stringify(r.tasks));
r=C.parseMinutes("田中さんが12月25日までに見積書を作成する\n次回会議は1/15に決定");
check("複数行と決定事項",r.tasks.length===1&&r.tasks[0].date==="12/25"&&r.decisions.length===1,JSON.stringify(r));
check("XSS文字列はそのまま文字列として保持",C.parseMinutes("<img src=x onerror=alert(1)>を確認する").tasks[0].work.indexOf("<img")>=0);
const demoHtml=fs.readFileSync(path.join(__dirname,"demo.html"),"utf8");
check("innerHTML不使用（textContent表示）",demoHtml.indexOf("innerHTML")<0);
/* 必須確認・回帰テスト */
r=C.parseMinutes("高橋さんは12月20日までに報告書を出してください");
check("必須:高橋さんは→担当=高橋",r.tasks.length===1&&r.tasks[0].person==="高橋"&&r.tasks[0].date==="12/20",JSON.stringify(r.tasks));
r=C.parseMinutes("鈴木さんに12/22までに資料の確認を依頼する");
check("さんに→担当抽出",r.tasks.length===1&&r.tasks[0].person==="鈴木",JSON.stringify(r.tasks));
r=C.parseMinutes("担当は山田さんで、12/23までに議事録をまとめる");
check("担当は〇〇→担当抽出",r.tasks.length===1&&r.tasks[0].person==="山田",JSON.stringify(r.tasks));
r=C.parseMinutes("12/24までに誰かが対応する");
check("特定できなければ要確認",r.tasks.length===1&&r.tasks[0].person===null&&r.tasks[0].ambiguous.length>0,JSON.stringify(r.tasks));
report("P3");
