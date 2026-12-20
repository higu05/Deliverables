
const fs=require("fs"),path=require("path");
const html=fs.readFileSync(path.join(__dirname,"demo.html"),"utf8");
const core=html.split("/*CORE-START*/")[1].split("/*CORE-END*/")[0];
const m={exports:{}};new Function("module","exports",core)(m,m.exports);
const C=m.exports;let pass=0,fail=0;const failures=[];
function check(name,cond,detail){if(cond){pass++;}else{fail++;failures.push(name+(detail?" :: "+detail:""));} }
function report(label){console.log(label+": "+pass+" passed, "+fail+" failed");failures.forEach(f=>console.log("  FAIL "+f));if(fail>0)process.exitCode=1;}

let r=C.parseDailyReport("倉庫で荷物の搬入作業中、通路に水がこぼれていて滑りそうになった。ヒヤリとした。");
check("場所抽出",r.place==="倉庫",JSON.stringify(r));
check("危険抽出",r.hazards.length>0,JSON.stringify(r));
r=C.parseDailyReport("工場のラインで機械に手が挟まりそうになり、部品が破損した。至急確認してほしい。");
check("要対応候補",r.urgency.indexOf("要対応候補")>=0,JSON.stringify(r));
r=C.parseDailyReport("今日は通常通り作業した。特に問題なし。");
check("抽出なしは要確認",r.ambiguous.length>0,JSON.stringify(r));
check("空入力は要確認",C.parseDailyReport("").ambiguous.length>0);
/* 必須確認・回帰テスト */
r=C.parseDailyReport("怪我もなかった");
check("必須:怪我もなかった→要対応にしない",r.urgency.indexOf("要対応")<0&&r.hazards.indexOf("怪我")<0,JSON.stringify(r));
r=C.parseDailyReport("倉庫で脚立を使った棚卸し作業中、脚立がぐらついた。");
check("脚立に対応",r.hazards.join("").indexOf("脚立")>=0,JSON.stringify(r));
r=C.parseDailyReport("荷捌き場でフォークリフトが棚にぶつかりそうになった。");
check("フォークリフト・ぶつかるに対応",r.hazards.join("").indexOf("フォークリフト")>=0&&r.hazards.join("").indexOf("衝突")>=0,JSON.stringify(r));
r=C.parseDailyReport("転倒はしなかったが、通路で滑りそうになった。");
check("否定と肯定の混在で滑りは残る",r.hazards.indexOf("滑り")>=0&&r.hazards.indexOf("転倒")<0,JSON.stringify(r));
/* v4回帰テスト */
r=C.parseDailyReport("怪我はなかったが棚が倒れた");
check("怪我はなかったが棚が倒れた→倒れが残る",r.hazards.indexOf("倒壊・転倒")>=0&&r.hazards.indexOf("怪我")<0,JSON.stringify(r));
r=C.parseDailyReport("作業中に指を切った");
check("切ったを抽出",r.hazards.indexOf("切り傷")>=0,JSON.stringify(r));
r=C.parseDailyReport("屋外作業で熱中症の症状が出た");
check("熱中症を抽出",r.hazards.indexOf("熱中症")>=0,JSON.stringify(r));
r=C.parseDailyReport("今日は会議をした");
check("何も抽出できない場合は要確認",r.hazards.length===0&&r.urgency.indexOf("要確認")>=0&&r.ambiguous.length>0,JSON.stringify(r));
report("P6");
