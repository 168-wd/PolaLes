// ===== 台詞データ =====
// chars: [{ id, src, pos, scale? }]  pos = "left" | "leftMid" | "rightMid" | "right"
// scale(任意) で個別に拡大縮小（1.0が基準）
const lines = [
    
  {
    // 1
    chars: [
      { id: "c1", src: "img/Ariot.png",       pos: "left",     scale: 1.10, filter: "brightness(0.5)" },
      { id: "c2", src: "img/Dubhe.png",       pos: "leftMid",  scale: 1.10, filter: "brightness(0.5)"},
      { id: "c3", src: "img/Alkaid.png",       pos: "rightMid", scale: 1.10 },
      { id: "c4", src: "img/Megrus.png",       pos: "right",    scale: 1.10, filter: "brightness(0.5)"}
    ],
    name: "アルカイド",
    text: "皆さま、本日はお集まりいただきありがとうございます[[wait]]\n"
    + "改めまして、私が Polales の代表 を務めております、アルカイドと申します[[wait]]\n"
    + "貴方が...今度の依頼主さんですね。"
  },

  {
    // 2
    chars: [
      { id: "c1", src: "img/Ariot.png",    pos: "left",     scale: 1.10, filter: "brightness(0.5)" },
      { id: "c2", src: "img/Dubhe.png",    pos: "leftMid",  scale: 1.10 },
      { id: "c3", src: "img/Alkaid.png",   pos: "rightMid", scale: 1.10, filter: "brightness(0.5)" },
      { id: "c4", src: "img/Megrus.png",   pos: "right",    scale: 1.10, filter: "brightness(0.5)" },
    ],
    name: "ドゥーベ",
    text: "ははっ！やっぱアルカイドは相変わらず丁寧だなぁ。[[wait]]\n"
    + "俺はドゥーベ。交渉人としてPolalesに所属してる、まぁうるさいだろうけど、よろしくな！！！\n"
  },

  {
    // 3
    chars: [
      { id: "c1", src: "img/Ariot.png",    pos: "left",     scale: 1.10, filter: "brightness(0.5)" },
      { id: "c2", src: "img/Dubhe.png",    pos: "leftMid",  scale: 1.10, filter: "brightness(0.5)" },
      { id: "c3", src: "img/Alkaid.png",   pos: "rightMid", scale: 1.10, filter: "brightness(0.5)" },
      { id: "c4", src: "img/Megrus.png",   pos: "right",    scale: 1.10 },
    ],
    name: "メグルス",
    text: "……ぼくはメグルスです。[[wait]]\n"
    + "主に書記官として書類の管理を……一応、頭を使う役目もできるつもりです。[[wait]]\n"
    + "ま、まぁ別に仲間のためとか言わなくても、やることはちゃんとやりますから。"
  },

   {
    // 4
    chars: [
      { id: "c1", src: "img/Ariot.png",    pos: "left",     scale: 1.10 },
      { id: "c2", src: "img/Dubhe.png",    pos: "leftMid",  scale: 1.10, filter: "brightness(0.5)" },
      { id: "c3", src: "img/Alkaid.png",   pos: "rightMid", scale: 1.10, filter: "brightness(0.5)" },
      { id: "c4", src: "img/Megrus.png",   pos: "right",    scale: 1.10, filter: "brightness(0.5)" },
    ],
    name: "アリオト",
    text: "まぁまぁ、そんなにツンツンしなくてもいいのよ、メグルスくん。[[wait]]\n"
    + "あなたが頑張り屋さんなのは、みんな知ってるんだよ。\n"
  },

{
    name: "アリオト",
    text: "私はアリオト。PolaLesの強行担当よ！困ったことがあれば何でも言って！[[wait]]\n"
    + "頭を使うようなことはメグルス君やドゥーベさんに任せちゃうけど、力仕事は何でもできるよ！\n"
  },

   {
    // 5
    chars: [
      { id: "c1", src: "img/Ariot.png",    pos: "left",     scale: 1.10, filter: "brightness(0.5)" },
      { id: "c2", src: "img/Dubhe.png",    pos: "leftMid",  scale: 1.10, filter: "brightness(0.5)" },
      { id: "c3", src: "img/Alkaid.png",   pos: "rightMid", scale: 1.10, filter: "brightness(0.5)" },
      { id: "c4", src: "img/Megrus.png",   pos: "right",    scale: 1.10 },
    ],
    name: "メグルス",
    text: "べ、別に頑張り屋とか……そんなんじゃないです！"
    + "ただ、不器用な人ばっかりだから、ぼくがちゃんとしないといけないだけです！！"
  },

   {
    // 6
    chars: [
      { id: "c1", src: "img/Ariot.png",    pos: "left",     scale: 1.10, filter: "brightness(0.5)" },
      { id: "c2", src: "img/Dubhe.png",    pos: "leftMid",  scale: 1.10 },
      { id: "c3", src: "img/Alkaid.png",   pos: "rightMid", scale: 1.10, filter: "brightness(0.5)" },
      { id: "c4", src: "img/Megrus.png",   pos: "right",    scale: 1.10, filter: "brightness(0.5)" },
    ],
    name: "ドゥーベ",
    text: "おいおい、メグルス〜。言うじゃねえか〜！\n"
    + "まぁ、嫌いじゃねぇぜそういうとこ！"
  },

   {
    // 7
    chars: [
      { id: "c1", src: "img/Ariot.png",    pos: "left",     scale: 1.10, filter: "brightness(0.5)" },
      { id: "c2", src: "img/Dubhe.png",    pos: "leftMid",  scale: 1.10, filter: "brightness(0.5)" },
      { id: "c3", src: "img/Alkaid.png",   pos: "rightMid", scale: 1.10 },
      { id: "c4", src: "img/Megrus.png",   pos: "right",    scale: 1.10, filter: "brightness(0.5)" },
    ],
    name: "アルカイド",
    text: "ええ、メグルスの真面目さと責任感は、私も頼もしく思っておりますよ。[[wait]]"
    + "少々素直でなくても、それは大切な個性ですから。"
  },

   {
    // 8
    chars: [
      { id: "c1", src: "img/Ariot.png",    pos: "left",     scale: 1.10, filter: "brightness(0.5)" },
      { id: "c2", src: "img/Dubhe.png",    pos: "leftMid",  scale: 1.10, filter: "brightness(0.5)" },
      { id: "c3", src: "img/Alkaid.png",   pos: "rightMid", scale: 1.10, filter: "brightness(0.5)" },
      { id: "c4", src: "img/Megrus.png",   pos: "right",    scale: 1.10 },
    ],
    name: "メグルス",
    text: "そういえば……アルカイド先生、僕にも知らせてくださいよ。"
    + "セントラルに新しい支店を設立するなんて[[wait]]\n"
    + "重要な情報を最後まで伏せるのは、正直どうかと思いますけど？。"
  },

   {
    // 9
    chars: [
      { id: "c1", src: "img/Ariot.png",    pos: "left",     scale: 1.10 },
      { id: "c2", src: "img/Dubhe.png",    pos: "leftMid",  scale: 1.10, filter: "brightness(0.5)" },
      { id: "c3", src: "img/Alkaid.png",   pos: "rightMid", scale: 1.10, filter: "brightness(0.5)" },
      { id: "c4", src: "img/Megrus.png",   pos: "right",    scale: 1.10, filter: "brightness(0.5)" },
    ],
    name: "アリオト",
    text: "あらあら、メグルスくん。ちゃんと教えてくださるに決まってるでしょう？[[wait]]\n"
    + "ほら、アルカイドさんがわざわざ“お知らせ”の場を用意してくださったんだから。"
  },

   {
    // 10
    chars: [
      { id: "c1", src: "img/Ariot.png",    pos: "left",     scale: 1.10, filter: "brightness(0.5)" },
      { id: "c2", src: "img/Dubhe.png",    pos: "leftMid",  scale: 1.10 },
      { id: "c3", src: "img/Alkaid.png",   pos: "rightMid", scale: 1.10, filter: "brightness(0.5)" },
      { id: "c4", src: "img/Megrus.png",   pos: "right",    scale: 1.10, filter: "brightness(0.5)" },
    ],
    name: "ドゥーベ",
    text: "メグルスはほんと素直じゃねぇな。知ってても知らなくても、どうせ駆り出されるんだからよ。"
  },

   {
    // 11
    chars: [
      { id: "c1", src: "img/Ariot.png",    pos: "left",     scale: 1.10, filter: "brightness(0.5)" },
      { id: "c2", src: "img/Dubhe.png",    pos: "leftMid",  scale: 1.10, filter: "brightness(0.5)" },
      { id: "c3", src: "img/Alkaid.png",   pos: "rightMid", scale: 1.10, filter: "brightness(0.5)" },
      { id: "c4", src: "img/Megrus.png",   pos: "right",    scale: 1.10 },
    ],
    name: "メグルス",
    text: "べ、別に駆り出されるのが嫌とかじゃなくて...!　ただ準備があるんですから！[[wait]]\n"
    + "ドゥーベが仕事をしてくないから、全部僕のところに回ってくるんです！！！"
  },

   {
    // 12
    chars: [
      { id: "c1", src: "img/Ariot.png",    pos: "left",     scale: 1.10, filter: "brightness(0.5)" },
      { id: "c2", src: "img/Dubhe.png",    pos: "leftMid",  scale: 1.10, filter: "brightness(0.5)" },
      { id: "c3", src: "img/Alkaid.png",   pos: "rightMid", scale: 1.10 },
      { id: "c4", src: "img/Megrus.png",   pos: "right",    scale: 1.10, filter: "brightness(0.5)" },
    ],
    name: "アルカイド",
    text: "ええ、ごもっともです。では改めまして\n"
  },

{
    name: "アルカイド",
    text: "――Polales からのお知らせです。"
  },

   {
    // 13
    chars: [
      { id: "c1", src: "img/Ariot.png",    pos: "left",     scale: 1.10 },
      { id: "c2", src: "img/Dubhe.png",    pos: "leftMid",  scale: 1.10, filter: "brightness(0.5)" },
      { id: "c3", src: "img/Alkaid.png",   pos: "rightMid", scale: 1.10, filter: "brightness(0.5)" },
      { id: "c4", src: "img/Megrus.png",   pos: "right",    scale: 1.10, filter: "brightness(0.5)" },
    ],
    name: "アリオト",
    text: "ふふ、ここからが本題ね。"
  },

   {
    // 14
    chars: [
      { id: "c1", src: "img/Ariot.png",    pos: "left",     scale: 1.10, filter: "brightness(0.5)" },
      { id: "c2", src: "img/Dubhe.png",    pos: "leftMid",  scale: 1.10, filter: "brightness(0.5)" },
      { id: "c3", src: "img/Alkaid.png",   pos: "rightMid", scale: 1.10 },
      { id: "c4", src: "img/Megrus.png",   pos: "right",    scale: 1.10, filter: "brightness(0.5)" },
    ],
    name: "アルカイド",
    text: "このたび Polales は、千葉デザイナー学院　セントラル４階にて支店を設立いたします。[[wait]]\n"
    + "そして、そのお披露目は――"
  },

   {
    // 15
    chars: [
      { id: "c1", src: "img/Ariot.png",    pos: "left",     scale: 1.10, filter: "brightness(0.5)" },
      { id: "c2", src: "img/Dubhe.png",    pos: "leftMid",  scale: 1.10 },
      { id: "c3", src: "img/Alkaid.png",   pos: "rightMid", scale: 1.10, filter: "brightness(0.5)" },
      { id: "c4", src: "img/Megrus.png",   pos: "right",    scale: 1.10, filter: "brightness(0.5)" },
    ],
    name: "ドゥーベ",
    text: "９月２７日と２８日の二日間限り！　だっけ？"
  },

   {
    // 16
    chars: [
      { id: "c1", src: "img/Ariot.png",    pos: "left",     scale: 1.10, filter: "brightness(0.5)" },
      { id: "c2", src: "img/Dubhe.png",    pos: "leftMid",  scale: 1.10, filter: "brightness(0.5)" },
      { id: "c3", src: "img/Alkaid.png",   pos: "rightMid", scale: 1.10 },
      { id: "c4", src: "img/Megrus.png",   pos: "right",    scale: 1.10, filter: "brightness(0.5)" },
    ],
    name: "アルカイド",
    text: "はい、その通りです。[[wait]]"
    + "２日間限りの特別な設立記念イベントとなります。ぜひ、皆さまお越しくださいませ。"
  },

   {
    // 17
    chars: [
      { id: "c1", src: "img/Ariot.png",    pos: "left",     scale: 1.10, filter: "brightness(0.5)" },
      { id: "c2", src: "img/Dubhe.png",    pos: "leftMid",  scale: 1.10, filter: "brightness(0.5)" },
      { id: "c3", src: "img/Alkaid.png",   pos: "rightMid", scale: 1.10, filter: "brightness(0.5)" },
      { id: "c4", src: "img/Megrus.png",   pos: "right",    scale: 1.10 },
    ],
    name: "メグルス",
    text: "……準備は僕がちゃんとやりますから。"
  },

   {
    // 18
    chars: [
      { id: "c1", src: "img/Ariot.png",    pos: "left",     scale: 1.10 },
      { id: "c2", src: "img/Dubhe.png",    pos: "leftMid",  scale: 1.10, filter: "brightness(0.5)" },
      { id: "c3", src: "img/Alkaid.png",   pos: "rightMid", scale: 1.10, filter: "brightness(0.5)" },
      { id: "c4", src: "img/Megrus.png",   pos: "right",    scale: 1.10 },
    ],
    name: "アリオト",
    text: "まぁ、頼りにしてるわね！メグルスくん。\n"
  },

   {
    // 19
    chars: [
      { id: "c1", src: "img/Ariot.png",    pos: "left",     scale: 1.10 },
      { id: "c2", src: "img/Dubhe.png",    pos: "leftMid",  scale: 1.10 },
      { id: "c3", src: "img/Alkaid.png",   pos: "rightMid", scale: 1.10, filter: "brightness(0.5)" },
      { id: "c4", src: "img/Megrus.png",   pos: "right",    scale: 1.10 },
    ],
    name: "ドゥーベ",
    text: "よし、支店も仲間も万全だ！　Polales、ますます盛り上げていこうぜ！"
  },

   {
    // 20
    chars: [
      { id: "c1", src: "img/Ariot.png",    pos: "left",     scale: 1.10 },
      { id: "c2", src: "img/Dubhe.png",    pos: "leftMid",  scale: 1.10 },
      { id: "c3", src: "img/Alkaid.png",   pos: "rightMid", scale: 1.10 },
      { id: "c4", src: "img/Megrus.png",   pos: "right",    scale: 1.10 },
    ],
    name: "アルカイド",
    text: "ええ。新しい拠点とともに、さらに多くの依頼者をお助けしてまいりましょう。"
  },

  {
    name: "アルカイド",
    text: "皆さまのお越しをお待ちしております"
  },
];

// ===== 状態と要素 =====
let index = -1;
let typing = false;
let timer = null;
const speed = 45; // 1文字あたりms（小さいほど速い）

const nameBar   = document.getElementById("nameBar");
const textBox   = document.getElementById("textBox");
const charLayer = document.getElementById("charLayer");

// ===== ユーティリティ =====
function asHtml(str = "") {
  return String(str).replace(/\n/g, "<br>");
}

const imageCache = new Map();
function preload(src) {
  if (!src || imageCache.has(src)) return;
  const img = new Image();
  img.src = src;
  imageCache.set(src, img);
}

// 立ち絵更新（line.chars が与えられた時のみ差し替え）
function renderChars(chars) {
  if (!Array.isArray(chars)) return;
  chars.forEach(c => preload(c.src));

  for (const c of chars) {
    const node = ensureCharNode(c); // 既存を再利用 or 新規作成

    // --- 位置クラスだけ安全に更新（アニメ再発火防止のため className 上書きしない）
    node.classList.remove("pos-left","pos-leftMid","pos-rightMid","pos-right");
    node.classList.add(`pos-${c.pos || "left"}`);

    // --- スケール／フィルタ更新
    if (c.scale)  node.style.setProperty("--scale", String(c.scale));
    else          node.style.removeProperty("--scale");

    if (c.filter) node.style.filter = c.filter;
    else          node.style.removeProperty("filter");

    // --- 画像は読み込み完了後にクロスフェード
    swapPortrait(node, c.src);
  }

  // ※ 今回含まれないキャラを消したい場合だけ下をONに（通常は残す）
  // const incoming = new Set(chars.map(c => c.id));
  // document.querySelectorAll("#charLayer .char").forEach(n => {
  //   if (!incoming.has(n.dataset.id)) n.remove();
  // });
}



function ensureCharNode(c) {
  let node = document.querySelector(`.char[data-id="${c.id}"]`);
  if (!node) {
    node = document.createElement("div");
    node.className = `char pos-${c.pos || "left"}`;
    node.dataset.id = c.id || "";
    if (c.scale)  node.style.setProperty("--scale", String(c.scale));
    if (c.filter) node.style.filter = c.filter;

    const inner = document.createElement("div");
    inner.className = "char-inner";
    node.appendChild(inner);

    const img = document.createElement("img");
    img.className = "portrait current";
    img.alt = c.id || "char";
    img.src = c.src;
    inner.appendChild(img);

    // ★ 初回だけふわっと出す（以降はクロスフェードに任せる）
    node.classList.add("fresh");
    setTimeout(() => node.classList.remove("fresh"), 300);

    charLayer.appendChild(node);
  }
  return node;
}


function swapPortrait(node, src) {
  const inner   = node.querySelector(".char-inner");
  const current = inner.querySelector(".portrait.current");

  // 同じ画像なら何もしない
  if (current && current.getAttribute("src") === src) return;

  const next = new Image();
  next.className = "portrait";  // まだ透明
  next.alt = current?.alt || "char";

  next.onload = () => {
    inner.appendChild(next);    // 旧の上に重ねる
    requestAnimationFrame(() => {
      next.classList.add("show");    // フェードイン
      next.classList.add("current");
      if (current) current.classList.remove("current");
      next.addEventListener("transitionend", () => {
        if (current && current.parentNode) current.parentNode.removeChild(current); // 旧を撤去
      }, { once: true });
    });
  };
  next.src = src;
}


// 1文字ずつ表示
function typeText(text, { append = false } = {}) {
  typing = true;
  let i = 0;

  // ★ このセグメントを出す前までの確定HTMLを保存
  segBaseHtml = append
    ? textBox.innerHTML.replace(/\s*<span class="caret"><\/span>\s*$/, "")
    : "";

  // まず確定部分だけに戻す（途中までの“俺はドゥ”などを消す）
  textBox.innerHTML = segBaseHtml;

  timer = setInterval(() => {
    const current = segBaseHtml + asHtml(text.slice(0, i + 1));
    textBox.innerHTML = current + ' <span class="caret"></span>';
    i++;
    if (i >= text.length) {
      clearInterval(timer);
      typing = false;
      textBox.innerHTML = (segBaseHtml + asHtml(text)) + ' <span class="caret"></span>';
    }
  }, speed);
}



// 進行
function nextPage() {
  // タイプ中→全文即時表示
  if (typing) {
  clearInterval(timer);
  typing = false;
  const currentSeg = segments[segIndex] ?? "";
  // ★ 部分表示は捨てて「確定テキスト + 現セグメント全文」で上書き
  textBox.innerHTML = (segBaseHtml + asHtml(currentSeg)) + ' <span class="caret"></span>';
  return;
}


  // まだ同じページ内に未表示のセグメントがあるなら、続き（追記表示）
  if (segIndex + 1 < segments.length) {
    segIndex++;
    // 1個目のセグメント以外は追記モードで
    typeText(segments[segIndex], { append: segIndex > 0 });
    return;
  }

  // ここから「次のページ」へ
  index++;
  if (index < lines.length) {
    const line = lines[index];

    // 立ち絵更新（必要なページだけ）
    if ("chars" in line) renderChars(line.chars);

    // 名前
    nameBar.textContent = line.name ?? "";

    // テキストを分割して、最初のセグメントから開始
    segments = splitSegments(line.text ?? "");
    segIndex = -1;
    textBox.innerHTML = ""; // ページを開くときは消してから
    if (segments.length === 0) {
      // 空なら即座に次へ
      nextPage();
    } else {
      segIndex++;
      typeText(segments[segIndex], { append: false });
    }
  } else {
    // シナリオ末尾
    nameBar.textContent = "";
    textBox.textContent = "おしまい";
  }
}


// --- ページ内の分割表示用 ---
let segments = [];
let segIndex = -1;
const WAIT_TOKEN = '[[wait]]';

// ★ 追加：このセグメントを出し始める“前”までの確定HTML
let segBaseHtml = "";


function splitSegments(text = "") {
  // [[wait]] で分割。両端の空白はそのまま、改行は既存関数で <br> に変換される
  return String(text).split(WAIT_TOKEN);
}

// ===== 入力（タップ/クリック両対応・二重発火ガード） =====
let lastStamp = 0;
function guardedNext(e) {
  const now = Date.now();
  if (now - lastStamp < 150) return; // touch→clickの二重発火対策
  lastStamp = now;
  if (e.type === "touchstart") e.preventDefault?.();
  nextPage();
}
document.body.addEventListener("click", guardedNext);
document.body.addEventListener("touchstart", guardedNext, { passive: false });

// //（必要なら）Enterキーでも進行
// document.addEventListener("keydown", (e) => { if (e.key === "Enter") nextPage(); });
