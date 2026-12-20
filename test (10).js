
const fs=require("fs"),path=require("path");
const html=fs.readFileSync(path.join(__dirname,"demo.html"),"utf8");
const core=html.split("/*CORE-START*/")[1].split("/*CORE-END*/")[0];
const m={exports:{}};new Function("module","exports",core)(m,m.exports);
const C=m.exports;let pass=0,fail=0;const failures=[];
function check(name,cond,detail){if(cond){pass++;}else{fail++;failures.push(name+(detail?" :: "+detail:""));} }
function report(label){console.log(label+": "+pass+" passed, "+fail+" failed");failures.forEach(f=>console.log("  FAIL "+f));if(fail>0)process.exitCode=1;}

let r=C.searchDocs("経費精算の方法を教えてください","社内",false);
check("経費精算で現行版が先頭",r.length>0&&r[0].id==="DOC-01",JSON.stringify(r.map(d=>d.id)));
check("旧版は初期除外",r.every(d=>d.version!=="旧版"));
r=C.searchDocs("在宅勤務はできますか","公開",true);
check("旧版表示時は旧版と分かる",r.some(d=>d.version==="旧版"),JSON.stringify(r.map(d=>d.id)));
r=C.searchDocs("役員報酬の基準を知りたい","公開",false);
check("権限外文書は非表示",r.every(d=>d.level!=="管理"),JSON.stringify(r.map(d=>d.id)));
r=C.searchDocs("有給休暇を取りたいのですが","公開",false);
check("自然文で有給文書に到達",r.length>0&&r[0].id==="DOC-04",JSON.stringify(r.map(d=>d.id)));
r=C.searchDocs("宇宙旅行の予約方法","社内",false);
check("該当なしは空",r.length===0,JSON.stringify(r.map(d=>d.id)));
/* 回帰テスト */
r=C.searchDocs("有休を取りたいのですが","公開",false);
check("略語「有休」で有給文書に到達",r.length>0&&r[0].id==="DOC-04",JSON.stringify(r.map(d=>d.id)));
r=C.searchDocs("会社の近くの美味しいラーメン屋を教えてください","社内",false);
check("関連が弱い検索は該当なし",r.length===0,JSON.stringify(r.map(d=>d.id)));
/* v4回帰テスト */
r=C.searchDocs("有休はいつまでに出せばいい？","公開",false);
check("有休はいつまでに出せばいい→有給休暇の申請方法",r.length>0&&r[0].title==="有給休暇の申請方法",JSON.stringify(r.map(d=>d.title)));
r=C.searchDocs("経費の締め切りはいつ","社内",false);
check("経費の締め切りはいつ→経費精算規程",r.length>0&&r[0].title==="経費精算規程",JSON.stringify(r.map(d=>d.title)));
r=C.searchDocs("社員食堂のメニュー","社内",false);
check("社員食堂のメニューは該当なし",r.length===0,JSON.stringify(r.map(d=>d.title)));
report("P2");
