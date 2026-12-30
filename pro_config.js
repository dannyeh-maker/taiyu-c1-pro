// 商業付費版設定檔（定價與收款方式決定後，直接改這裡再推送即可自動更新）
window.PRO_CONFIG = {
  brandName: "台語隨身練 Pro",
  trialDays: 15,
  // 方案卡片（等你決定好定價後，把價格與說明填進來即可）
  priceHeadline: "早鳥方案籌備中・私訊享首波優惠",
  priceSub: "一次開通即可解鎖全部 C1／C2 實戰題庫、10 秒手寫對譯、33% 手寫查字與 AI 寫作診斷",
  plans: [
    { name: "🎓 考期衝刺版（半年 180 天）", price: "定價籌備中", desc: "完整 C1/C2 題庫、手寫對譯、寫作即時診斷" },
    { name: "👑 終身買斷 Pro 版（永久使用）", price: "早鳥優惠籌備中", desc: "永久不限期使用＋未來新增題庫免費更新", highlight: true }
  ],
  // 收款與聯絡引導（之後可換成你的 LINE 官方帳號連結、LINE Pay 或匯款資訊）
  purchaseSteps: [
    "① 透過 LINE／私訊聯絡作者確認方案與早鳥優惠價",
    "② 完成 LINE Pay 或銀行轉帳後，傳送帳號後五碼",
    "③ 立即收到專屬開通序號（格式：TYPRO-XXXX-XXXX-XXXX）",
    "④ 回到本畫面輸入序號，1 秒解鎖並保留全部試用期紀錄！"
  ],
  contactBtnLabel: "💬 聯絡作者取得開通序號",
  contactUrl: "", // 之後填入你的 LINE 連結，例如 "https://line.me/ti/p/你的ID"
  contactNote: "（尚未設定聯絡連結時，請直接私訊分享此網址給你的老師／作者索取專屬序號）"
};
