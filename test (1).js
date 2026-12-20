
const fs=require("fs"),path=require("path");
const html=fs.readFileSync(path.join(__dirname,"demo.html"),"utf8");
const core=html.split("/*CORE-START*/")[1].split("/*CORE-END*/")[0];
const m={exports:{}};new Function("module","exports",core)(m,m.exports);
const C=m.exports;let pass=0,fail=0;const failures=[];
function check(name,cond,detail){if(cond){pass++;}else{fail++;failures.push(name+(detail?" :: "+detail:""));} }
function report(label){console.log(label+": "+pass+" passed, "+fail+" failed");failures.forEach(f=>console.log("  FAIL "+f));if(fail>0)process.exitCode=1;}

const crypto=require("crypto");
function ref(s){return crypto.createHash("sha256").update(s,"utf8").digest("hex");}
check("SHA-256既知ベクトル(abc)",C.sha256("abc")==="ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad",C.sha256("abc"));
check("SHA-256既知ベクトル(空)",C.sha256("")==="e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",C.sha256(""));
check("SHA-256 crypto一致(空)",C.sha256("")===ref(""),C.sha256("")+" vs "+ref(""));
check("SHA-256 crypto一致(abc)",C.sha256("abc")===ref("abc"),C.sha256("abc")+" vs "+ref("abc"));
const jp="日本語の文章です。承認・実行：業務エージェント「タスク登録」（依頼者:担当者A）";
check("必須:SHA-256 crypto一致(日本語文)",C.sha256(jp)===ref(jp),C.sha256(jp)+" vs "+ref(jp));
const long="あいうえお漢字テスト12345。".repeat(200);
check("SHA-256 crypto一致(長文)",C.sha256(long)===ref(long),C.sha256(long)+" vs "+ref(long));
let s=C.createState();
check("権限外は拒否",C.requestAction(s,"閲覧エージェント","送金","担当者A").status==="拒否");
check("承認必要操作は承認待ち",C.requestAction(s,"業務エージェント","タスク登録","担当者A").status==="承認待ち");
check("依頼者本人は承認不可",C.approveAction(s,"担当者A").status==="承認不可");
check("別承認者で承認・実行",C.approveAction(s,"担当者B").status==="承認・実行");
check("正常ログ検証OK",C.verifyLog(s).ok===true,C.verifyLog(s).reason);
s.log.pop();
check("末尾削除を検知",C.verifyLog(s).ok===false,C.verifyLog(s).reason);
let s2=C.createState();C.requestAction(s2,"業務エージェント","文書閲覧","担当者A");
s2.log[0].entry="書き換え";
check("途中改ざんを検知",C.verifyLog(s2).ok===false,C.verifyLog(s2).reason);
let s3=C.createState();s3.stopped=true;
check("停止中は依頼不可",C.requestAction(s3,"業務エージェント","文書閲覧","担当者A").status==="停止中");
C.resetState(s3);
check("リセットで停止解除",s3.stopped===false&&C.requestAction(s3,"業務エージェント","文書閲覧","担当者A").status==="実行");
report("P5");
