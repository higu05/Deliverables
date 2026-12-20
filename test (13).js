
const fs=require("fs"),path=require("path");
const html=fs.readFileSync(path.join(__dirname,"demo.html"),"utf8");
const core=html.split("/*CORE-START*/")[1].split("/*CORE-END*/")[0];
const m={exports:{}};new Function("module","exports",core)(m,m.exports);
const C=m.exports;let pass=0,fail=0;const failures=[];
function check(name,cond,detail){if(cond){pass++;}else{fail++;failures.push(name+(detail?" :: "+detail:""));} }
function report(label){console.log(label+": "+pass+" passed, "+fail+" failed");failures.forEach(f=>console.log("  FAIL "+f));if(fail>0)process.exitCode=1;}
const CASES=[{"expect": ["見積・料金"], "text": "導入するとお金はどれくらいかかりますか"}, {"expect": ["見積・料金"], "text": "月々いくらで使えますか"}, {"expect": ["見積・料金"], "text": "費用の目安を教えてください"}, {"expect": ["見積・料金"], "text": "予算は30万円くらいですが収まりますか"}, {"expect": ["見積・料金"], "text": "支払い方法は銀行振込ですか"}, {"expect": ["見積・料金"], "text": "値段表はありますか"}, {"expect": ["見積・料金"], "text": "コストを抑える方法はありますか"}, {"expect": ["見積・料金"], "text": "金額の内訳を知りたいです"}, {"expect": ["見積・料金"], "text": "見積書を発行してもらえますか"}, {"expect": ["見積・料金"], "text": "料金体系を説明してください"}, {"expect": ["納期・スケジュール"], "text": "いつまでに納品してもらえますか"}, {"expect": ["納期・スケジュール"], "text": "何日くらいで使えるようになりますか"}, {"expect": ["納期・スケジュール"], "text": "来月から開始したいのですが間に合いますか"}, {"expect": ["納期・スケジュール"], "text": "導入期間はどれくらいですか"}, {"expect": ["納期・スケジュール"], "text": "スケジュールの目安をください"}, {"expect": ["納期・スケジュール"], "text": "いつから利用できますか"}, {"expect": ["納期・スケジュール"], "text": "納期を短縮できますか"}, {"expect": ["機能・仕様"], "text": "既存の会計ソフトと連携できますか"}, {"expect": ["機能・仕様"], "text": "スマートフォンでも使えますか"}, {"expect": ["機能・仕様"], "text": "どんな機能がありますか"}, {"expect": ["機能・仕様"], "text": "外部システムへの接続は可能ですか"}, {"expect": ["機能・仕様"], "text": "英語表示に対応していますか"}, {"expect": ["機能・仕様"], "text": "仕様書を見せてください"}, {"expect": ["導入・申込"], "text": "申し込みの手続きを教えてください"}, {"expect": ["導入・申込"], "text": "契約方法を知りたいです"}, {"expect": ["導入・申込"], "text": "始め方を説明してください"}, {"expect": ["導入・申込"], "text": "導入の流れはどうなりますか"}, {"expect": ["導入・申込"], "text": "試用はできますか"}, {"expect": ["サポート・保守"], "text": "困ったときのサポート体制を教えてください"}, {"expect": ["サポート・保守"], "text": "保守の範囲はどこまでですか"}, {"expect": ["サポート・保守"], "text": "使い方のマニュアルはありますか"}, {"expect": ["サポート・保守"], "text": "問い合わせ先を教えてください"}, {"expect": ["資料・説明"], "text": "資料を送ってください"}, {"expect": ["資料・説明"], "text": "パンフレットはありますか"}, {"expect": ["資料・説明"], "text": "説明会に参加したいです"}, {"expect": ["資料・説明"], "text": "導入事例を見たいです"}, {"expect": ["資料・説明"], "text": "デモを見せてもらえますか"}, {"expect": ["見積・料金", "納期・スケジュール"], "text": "料金の見積と納期を教えて"}, {"expect": ["見積・料金", "納期・スケジュール", "サポート・保守"], "text": "費用と導入期間とサポート体制を知りたい"}, {"expect": ["資料・説明", "見積・料金"], "text": "資料と見積書をください"}, {"expect": ["機能・仕様", "見積・料金"], "text": "連携できるかと、いくらかかるか教えて"}, {"expect": ["要担当者対応"], "text": "システムが動かないので料金を返金してほしい"}, {"expect": ["要担当者対応"], "text": "解約したいのですが手続きを教えて"}, {"expect": ["要担当者対応"], "text": "対応が悪くて苦情を言いたい"}, {"expect": ["要担当者対応"], "text": "障害が発生して業務が止まっています"}, {"expect": ["要担当者対応"], "text": "クレームです。担当者を出してください"}, {"expect": ["要担当者対応"], "text": "故障したので直してください"}, {"expect": ["個人情報差し戻し"], "text": "連絡先は09012345678です"}, {"expect": ["個人情報差し戻し"], "text": "電話は０９０-１２３４-５６７８です"}, {"expect": ["個人情報差し戻し"], "text": "メールはｔａｒｏ＠ｅｘａｍｐｌｅ．ｃｏｍです"}, {"expect": ["個人情報差し戻し"], "text": "担当者の携帯090-1234-5678に連絡ください"}, {"expect": ["分類不能"], "text": "今日は良い天気ですね"}, {"expect": ["分類不能"], "text": "御社の社長はどなたですか"}, {"expect": ["分類不能"], "text": "採用はしていますか"}, {"expect": ["分類不能"], "text": "住所を教えてください"}]
CASES.forEach(function(c){
  const r=C.classifyInquiry(c.text);
  let ok;
  if(c.expect.length===1&&["要担当者対応","個人情報差し戻し","分類不能"].includes(c.expect[0])){
    ok=(r.status===c.expect[0]);
  }else{
    ok=(r.status==="回答案作成"&&JSON.stringify(r.categories.slice().sort())===JSON.stringify(c.expect.slice().sort()));
  }
  check(c.text,ok,"expected "+JSON.stringify(c.expect)+" got "+r.status+" "+JSON.stringify(r.categories));
});
/* 必須確認・回帰テスト */
check("必須:返品してお金を戻してほしい→要担当者対応",
  C.classifyInquiry("返品してお金を戻してほしい").status==="要担当者対応",
  C.classifyInquiry("返品してお金を戻してほしい").status);
check("必須:担当者の対応がひどすぎます。料金も高い→要担当者対応",
  C.classifyInquiry("担当者の対応がひどすぎます。料金も高い").status==="要担当者対応",
  C.classifyInquiry("担当者の対応がひどすぎます。料金も高い").status);
let r1=C.classifyInquiry("料金を教えてください。あと、社長に直接会って話したいのですが");
check("用件以外の内容が残れば担当者確認",r1.status==="回答案作成"&&r1.needsStaffCheck===true,JSON.stringify(r1));
r1=C.classifyInquiry("料金の見積を教えてください");
check("回答案にFAQ番号と根拠文",r1.answers.length>0&&r1.answers[0].faq==="FAQ-01"&&r1.answers[0].basis.indexOf("FAQ-01")>=0,JSON.stringify(r1.answers));
check("住所らしき文字列を検知",
  C.classifyInquiry("送付先は東京都新宿区西新宿2丁目8番1号です。資料をください").status==="個人情報差し戻し",
  C.classifyInquiry("送付先は東京都新宿区西新宿2丁目8番1号です。資料をください").status);
check("郵便番号らしき文字列を検知",
  C.classifyInquiry("〒160-0023へ資料を送ってください").status==="個人情報差し戻し",
  C.classifyInquiry("〒160-0023へ資料を送ってください").status);
/* v4回帰テスト */
["結構です。料金の案内は不要です","連絡しないでください","メールの配信停止をお願いします","二重引き落としになっています","身に覚えのない請求が来ています"].forEach(function(t){
  check("要担当者対応「"+t+"」",C.classifyInquiry(t).status==="要担当者対応",C.classifyInquiry(t).status);
});
r1=C.classifyInquiry("料金を教えてください。あと、社長に直接会って話したいのですが");
check("残り内容ありは担当者確認（折りたたみ表示の前提）",r1.needsStaffCheck===true,JSON.stringify(r1));
/* 提出版回帰テスト:解約・中止・見送りの意思表示は要担当者対応。
   「導入をやめた場合の費用は？」は意思表示ではなく条件確認の質問だが、
   解約時の費用は契約条件に依存し定型回答で誤案内する恐れがあるため、
   安全側として要担当者対応にする方針。 */
["契約をやめたい","利用を中止したい","今回は見送ります","導入をやめた場合の費用は？"].forEach(function(t){
  check("提出版:要担当者対応「"+t+"」",C.classifyInquiry(t).status==="要担当者対応",C.classifyInquiry(t).status);
});
["料金を教えてください","導入手順を知りたい"].forEach(function(t){
  check("提出版:回答案作成のまま「"+t+"」",C.classifyInquiry(t).status==="回答案作成",C.classifyInquiry(t).status);
});
report("P1 ("+CASES.length+" cases + regression)");
