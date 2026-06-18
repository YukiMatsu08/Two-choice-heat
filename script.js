/**
 * クイズの問題データ（全5問・丁寧な文章と可愛いイラスト想定版）
 * 正解の配置をランダムに入れ替えました
 */
/**
 * クイズの問題データ：熱中症・水分補給編（全5問・2択シャッフル済み）
 */
const quizData = [
  {
    question: "【第1問：水分補給のタイミング】\n夏の炎天下での屋外作業が始まります。脱水症を防ぐための水分補給のやり方として、正しい行動はどちらでしょうか？",
    options: [
      { text: "喉が渇く前に、時間を決めて定期的に「スポーツドリンクや麦茶」を小まめに飲む", image: "assets/heat_q1_choice_a.jpg", isCorrect: true },
      { text: "作業に集中し、喉がカラカラに渇いてから一気に「冷たいお茶や水」を大量に飲む", image: "assets/heat_q1_choice_b.jpg", isCorrect: false }
    ],
    explanation: "正解は「喉が渇く前に、定期的に小まめに飲む」です。\n『喉が渇いた』と感じた時点ですでに体内の水分は不足し始めています。また、一気に大量の水を飲むと胃に負担がかかり、尿としてすぐ排出されてしまいます。作業前、および20〜30分おきにカップ1杯ずつの補給が鉄則です。\n\n（イラスト案A：タイマーを意識して爽やかにスポーツドリンクを飲む作業員 / イラスト案B：フラフラになりながら一気飲みしている作業員）"
  },
  {
    question: "【第2問：休憩の取り方】\n午前の作業が一段落し、15分間の休憩に入ることになりました。体温を下げるための休憩のとり方として、不適切なものはどちらでしょうか？",
    options: [
      { text: "日向の作業現場の端で、ヘルメットや安全ベストを着用したまま座り込んで休む", image: "assets/heat_q2_choice_a.jpg", isCorrect: false },
      { text: "日陰やエアコンの効いた休憩所に移動し、帽子やベストを脱いで上着のボタンを緩める", image: "assets/heat_q2_choice_b.jpg", isCorrect: true }
    ],
    explanation: "正解は「日陰やエアコンの効いた場所で、装備を脱いで休む」です。不適切な行動は日向で装備をつけたまま休むことです。\n作業服や安全ベスト、ヘルメットは熱がこもりやすい構造になっています。休憩時はこれらを一時的に脱ぎ、衣服の中の熱気と湿気を逃がして、しっかり体温を下げることが重要です。\n\n（イラスト案A：日向でガタガタ震えながら防具をつけたまま座るのん気な作業員 / イラスト案B：涼しい日陰でヘルメットを脱いで涼んでいる賢い作業員）"
  },
  {
    question: "【第3問：体調がおかしいと感じたら】\n作業中、頭がボーッとして軽いつもりや立ちくらみがしてきました。納期が迫っていますが、どう行動すべきでしょうか？",
    options: [
      { text: "ただちに作業を一時中断し、日陰に退避して周囲のメンバーや事業所に報告する", image: "assets/heat_q3_choice_a.jpg", isCorrect: true },
      { text: "納期の遅れを防ぐため、「少し寝不足なだけだ」と自分に言い聞かせてそのまま作業を続ける", image: "assets/heat_q3_choice_b.jpg", isCorrect: false }
    ],
    explanation: "正解は「ただちに作業を一時中断し、日陰に退避して報告する」です。\n軽いめまいや立ちくらみ、足のつり（こむら返り）は、熱中症の初期症状（Ⅰ度）です。この段階で『これくらい大丈夫』と無理をすると、一気に意識を失うなど重症化するリスクがあります。自分を過信せず、早めのSOSが命を救います。\n\n（イラスト案A：『ちょっとタイム！』と手を挙げて日陰の軽トラへ向かう作業員 / イラスト案B：目の前がチカチカした状態で涙目でフラフラ作業している絵）"
  },
  {
    question: "【第4問：仲間が倒れたときの応急処置】\n一緒に作業していた仲間が「頭が痛い、気持ち悪い」と座り込んでしまいました。意識ははっきりしています。まず最初に行うべき正しい処置はどちらでしょうか？",
    options: [
      { text: "声をかけながら日向のまま寝かせ、急いで冷たいスポーツドリンクをコップ3杯無理やり飲ませる", image: "assets/heat_q4_choice_a.jpg", isCorrect: false },
      { text: "涼しい場所に運び、服を緩めて、太い血管がある首の後ろ、脇の下、足の付け根を冷やす", image: "assets/heat_q4_choice_b.jpg", isCorrect: true }
    ],
    explanation: "正解は「涼しい場所に運び、服を緩めて、首・脇の下・足の付け根を冷やす」です。\n熱中症が疑われる場合は、まず体温を下げることが最優先です。衣服を緩めて風通しを良くし、保冷剤や冷たいペットボトルで太い血管が通る場所を冷やしましょう。また、本人が吐き気を訴えている場合は、無理に水分を飲ませると窒息（誤嚥）の原因になるので避けてください。\n\n（イラスト案A：慌てて水を口に注ぎ込もうとするマヌケな絵 / イラスト案B：的確に脇の下や首元に冷たいボトルを当てて看病する可愛い絵）"
  },
  {
    question: "【第5問：前日からの予防策】\n明日も最高気温が35度を超える猛暑日の中で屋外作業を行うことが分かっています。前夜の過ごし方として、適切な行動はどちらでしょうか？",
    options: [
      { text: "しっかりと睡眠時間を確保し、アルコールは控えて、水分と栄養のある夕食をとる", image: "assets/heat_q5_choice_a.jpg", isCorrect: true },
      { text: "暑気払いとして深夜までビールをたくさん飲み、睡眠不足のまま翌朝の現場へ向かう", image: "assets/heat_q5_choice_b.jpg", isCorrect: false }
    ],
    explanation: "正解は「しっかりと睡眠時間を確保し、アルコールは控える」です。\n熱中症の発生は、当日の環境だけでなく前日の体調に大きく左右されます。特にアルコールには強い利尿作用があるため、夜にたくさん飲むと翌朝の時点で体が水分不足（脱水傾向）になってしまいます。深い睡眠をとることが最大の予防です。\n\n（イラスト案A：夜10時にすやすやと気持ちよさそうに寝ている可愛い作業員 / イラスト案B：深夜までお酒を飲んでどんちゃん騒ぎをしているのん気な作業員）"
  }
];

let currentQuestionIndex = 0;
let score = 0;

/**
 * 1. オープニング画面
 */
function showOpening() {
  currentQuestionIndex = 0;
  score = 0;

  // オープニング用の可愛い熱中症対策イメージを設定
  const guideArea = document.getElementById('guide-area');
  const guideImg = document.getElementById('guide-img');
  guideImg.src = "assets/heat_opening.jpg"; 
  guideArea.style.display = 'block';

  const messageEl = document.getElementById('message');
  messageEl.innerText = "【屋外作業安全衛生教育クイズ - 熱中症・水分補給編】\n\nこのクイズは、夏の炎天下や厳しい暑さの中で働くみなさんが、熱中症のリスクから身を守るための「予防策」と、万が一不調を感じた時の「正しい応急処置」を学ぶための2択クイズです。\n\n全5問、現場での適切な判断と体調管理を意識してチャレンジしてみましょう。";

  const optionsContainer = document.getElementById('options');
  optionsContainer.innerHTML = '';
  
  const startBtn = document.createElement('button');
  startBtn.innerText = "クイズを開始する";
  startBtn.onclick = () => showQuestion();
  optionsContainer.appendChild(startBtn);
}

/**
 * 2. 問題画面（選択肢画像を2枚表示）
 */
function showQuestion() {
  document.getElementById('guide-area').style.display = 'none';

  const currentQuiz = quizData[currentQuestionIndex];
  const messageEl = document.getElementById('message');
  messageEl.innerText = currentQuiz.question;

  const optionsContainer = document.getElementById('options');
  optionsContainer.style.opacity = 0;

  setTimeout(() => {
    optionsContainer.innerHTML = '';

    currentQuiz.options.forEach(opt => {
      const btn = document.createElement('button');
      btn.className = "image-option";
      btn.onclick = () => checkAnswer(opt.isCorrect);

      const img = document.createElement('img');
      img.src = opt.image;
      img.alt = opt.text;
      img.className = "option-thumbnail";

      const textSpan = document.createElement('span');
      textSpan.innerText = opt.text;
      textSpan.className = "option-text";

      btn.appendChild(img);
      btn.appendChild(textSpan);
      optionsContainer.appendChild(btn);
    });
    optionsContainer.style.opacity = 1;
  }, 150);
}

/**
 * 3. 正誤発表・解説画面
 */
function checkAnswer(isCorrect) {
  const currentQuiz = quizData[currentQuestionIndex];
  
  let resultHeader = "";
  if (isCorrect) {
    score++;
    resultHeader = "【⭕️ 正解】\n\n";
  } else {
    resultHeader = "【❌ 不正解】\n\n";
  }

  const messageEl = document.getElementById('message');
  messageEl.innerText = resultHeader + currentQuiz.explanation;

  const optionsContainer = document.getElementById('options');
  optionsContainer.innerHTML = '';
  
  const nextBtn = document.createElement('button');
  if (currentQuestionIndex < quizData.length - 1) {
    nextBtn.innerText = "次の問題へ";
    nextBtn.onclick = () => {
      currentQuestionIndex++;
      showQuestion();
    };
  } else {
    nextBtn.innerText = "結果発表を見る";
    nextBtn.onclick = () => showResult();
  }
  optionsContainer.appendChild(nextBtn);
}

/**
 * 4. 結果発表画面
 */
/**
 * 4. 結果発表画面
 */
function showResult() {
  const guideArea = document.getElementById('guide-area');
  const guideImg = document.getElementById('guide-img');
  
  // スコアによってイラストを切り替える
  if (score === 5) {
    guideImg.src = "assets/heat_result_safe.jpg"; // 安全・合格の可愛いイラスト
  } else {
    guideImg.src = "assets/heat_result_danger.jpg"; // ちょっと注意を促すイラスト
  }
  guideArea.style.display = 'block';

  const messageEl = document.getElementById('message');
  let comment = "";
  
  if (score === 5) {
    comment = "【安全就業基準：合格】\n素晴らしい知識量です！正しい水分補給のタイミングや応急処置を完全に理解しています。これからも体調管理を徹底し、安全第一で健康に作業を行ってください。";
  } else if (score >= 3) {
    comment = "【安全就業基準：もう一歩】\n基本的な知識は備わっていますが、いくつかの判断で熱中症を悪化させる油断や誤解が見られました。間違えたポイントをしっかり復習し、実際の夏場のアウトドア現場に役立ててください。";
  } else {
    comment = "【安全就業基準：再受講を推奨】\n現場での重大な健康リスク（重症化）に繋がる選択肢を選んでしまいました。夏の現場では命に関わる可能性があるため、熱中症対策マニュアルをもう一度読み直してみましょう。";
  }

  messageEl.innerText = `【結果発表】\nあなたの正解数は 5問中 ${score}問 でした。\n\n${comment}`;

  const optionsContainer = document.getElementById('options');
  optionsContainer.innerHTML = '';

  const retryBtn = document.createElement('button');
  retryBtn.innerText = "もう一度挑戦する";
  retryBtn.onclick = () => showOpening();
  optionsContainer.appendChild(retryBtn);
}

window.onload = () => {
  showOpening();
};