/* ── お問い合わせフォーム送信 ── */
const GAS_URL     = 'https://script.google.com/macros/s/AKfycbwdwsM9Y2471FYWEkc3mvsRPL4aMyoghy5HwRv397PH6RmQpaRg5hKVvZOQgttL5C0SeQ/exec';
const form        = document.getElementById('contact-form');
const successMsg  = document.getElementById('form-success');
const notice      = document.getElementById('form-notice');
const errorMsg    = document.getElementById('form-error');
const submitBtn   = document.getElementById('submit-btn');
const submitLabel = document.getElementById('submit-label');
const ERROR_DEFAULT = errorMsg.textContent.trim();

const showError = (text) => {
  errorMsg.textContent = text;
  errorMsg.classList.remove('hidden');
};

/* Turnstile のトークンは使い捨て。送信に失敗したら取り直す */
const resetTurnstile = () => {
  if (window.turnstile) window.turnstile.reset();
};

/* WEB SERVICE の「相談する」から来たとき（contact.html?plan=…）は、プラン名を表示し、種別を選んでおく。
   GAS の CATEGORIES に無い種別は破棄されるため、種別は増やさず、プラン名は本文の先頭に付けて送る */
const PLANS = {
  chokotto:    'ちょこっと、おまかせ',
  tsukutte:    'つくって、おまかせ',
  shikkari:    'しっかり、おまかせ',
  tsukurudake: 'つくるだけ',
};
const planKey   = new URLSearchParams(location.search).get('plan');
const planField = document.getElementById('plan-field');
let selectedPlan = Object.prototype.hasOwnProperty.call(PLANS, planKey) ? PLANS[planKey] : '';

if (selectedPlan) {
  document.getElementById('plan-name').textContent = selectedPlan;
  planField.hidden = false;
  form.elements.category.value = 'お仕事の依頼・相談';
  /* 取り消しても欄は残し、プラン一覧（web.html#plans）へ戻って選び直せるようにする */
  document.getElementById('plan-clear').addEventListener('click', (e) => {
    selectedPlan = '';
    document.getElementById('plan-name').textContent = '指定なし';
    e.currentTarget.hidden = true;
    document.getElementById('plan-change').focus();
  });
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  if (!form.checkValidity()) { form.reportValidity(); return; }

  /* Turnstile の確認が終わるまで送信しない。
     読み込みに失敗した場合（広告ブロッカー等）も止める。GAS が検証を始めると、トークン無しの送信は
     黙って破棄され「送信完了」と表示されてしまうため、メールでの連絡先を案内する */
  if (form.querySelector('.cf-turnstile')) {
    const token = form.querySelector('[name="cf-turnstile-response"]');
    if (!token || !token.value) {
      showError('ボット確認が完了していません。少し待ってから、もう一度お試しください。うまく進まない場合は mayu@sakasaew.com まで、メールでご連絡ください。');
      return;
    }
  }

  submitBtn.disabled = true;
  submitLabel.textContent = '送信中…';
  errorMsg.classList.add('hidden');

  const data = new FormData(form);
  if (selectedPlan) data.set('message', `【ご相談のプラン】${selectedPlan}\n\n${data.get('message')}`);

  try {
    await fetch(GAS_URL, {
      method: 'POST',
      mode: 'no-cors',
      body: new URLSearchParams(data),
    });
    form.classList.add('hidden');
    notice.classList.add('hidden');
    successMsg.classList.remove('hidden');
  } catch {
    showError(ERROR_DEFAULT);
    resetTurnstile();
    submitBtn.disabled = false;
    submitLabel.textContent = '送信する →';
  }
});
