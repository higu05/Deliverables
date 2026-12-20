
const fs=require("fs"),path=require("path");
const html=fs.readFileSync(path.join(__dirname,"demo.html"),"utf8");
const core=html.split("/*CORE-START*/")[1].split("/*CORE-END*/")[0];
const m={exports:{}};new Function("module","exports",core)(m,m.exports);
const C=m.exports;let pass=0,fail=0;const failures=[];
function check(name,cond,detail){if(cond){pass++;}else{fail++;failures.push(name+(detail?" :: "+detail:""));} }
function report(label){console.log(label+": "+pass+" passed, "+fail+" failed");failures.forEach(f=>console.log("  FAIL "+f));if(fail>0)process.exitCode=1;}

let r=C.auditAnswer("宿泊費の上限は1泊12000円です。","出張規程：宿泊費の上限は1泊12000円とする。");
check("自動検出なし判定",r.verdict.indexOf("自動検出なし")>=0,JSON.stringify(r));
r=C.auditAnswer("宿泊費の上限は1泊15000円です。","出張規程：宿泊費の上限は1泊12000円とする。");
check("数値不一致検出",r.verdict.indexOf("要確認")>=0&&r.reasons.join("").indexOf("15000")>=0,JSON.stringify(r));
r=C.auditAnswer("申請期限は12月25日です。","申請は月末までに行う。");
check("日付不一致検出",r.verdict.indexOf("要確認")>=0,JSON.stringify(r));
r=C.auditAnswer("この制度は社員に大変好評で離職率が下がりました。","在宅勤務は週2日まで認める。");
check("根拠にない記述を検出",r.verdict.indexOf("要確認")>=0,JSON.stringify(r));
r=C.auditAnswer("","根拠文");
check("空は判定不能",r.verdict.indexOf("判定不能")>=0,JSON.stringify(r));
check("CSV解析",C.parseCSV("回答A,根拠A\n回答B,根拠B").length===2);
/* 必須確認・回帰テスト */
r=C.auditAnswer("週2日まで禁止です","在宅勤務は週2日まで認める。");
check("必須:禁止/認めるの逆転を検出",r.verdict.indexOf("要確認")>=0,JSON.stringify(r));
r=C.auditAnswer("在宅勤務は週2日まで可です。","在宅勤務は週2日まで不可とする。");
check("可/不可の逆転を検出",r.verdict.indexOf("要確認")>=0,JSON.stringify(r));
r=C.auditAnswer("申請は3日以上前に行ってください。","申請は3日以下前に行う。");
check("以上/以下の逆転を検出",r.verdict.indexOf("要確認")>=0,JSON.stringify(r));
r=C.auditAnswer("この費用は対象ではない。","この費用は対象である。");
check("ではないの食い違いを検出",r.verdict.indexOf("要確認")>=0,JSON.stringify(r));
report("P4");
