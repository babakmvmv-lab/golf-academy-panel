// --- Rules Academy JS ---
// EXACT DESIGN FROM IMAGE IMG_0233.jpeg (LANDSCAPE) - NO PREVIOUS DESIGN
// TEXT: SIMULATED TEST DATA • NO EXAM RESULT OR ISSUED CERTIFICATE EXISTS • PREVIEW OR • NOT FOR VERIFICATION
// LOGO: /source/assets/puttclub_logo.png (EXACT PROVIDED IMAGE)

const config = {
  questionSeconds: 30,
  courseDurationLabel: 'Course Duration',
  certificate: {
    logo: '/source/assets/puttclub_logo.png',
    signer1: 'Putt Club Golf Academy',
    signer2: 'Academy Board',
    title: 'CERTIFICATE OF COMPLETION',
    courseName: 'Putt Club Golf Academy'
  }
};

let allCourses = [];
let profile = () => ({ name: 'Golf Academy Member' });
let certificateImageCache = new Map();

// --- Question Time Logic ---
function remainingExamMs(config, attempt) {
  const qSeconds = config?.questionSeconds || 30;
  const totalQuestions = attempt?.questions?.length || 0;
  const baseTime = totalQuestions * qSeconds * 1000;
  const elapsed = attempt?.elapsed_ms || 0;
  return Math.max(0, baseTime - elapsed);
}

function courseDurationLabel(config, attempt) {
  const qSeconds = config?.questionSeconds || 30;
  const totalQuestions = attempt?.questions?.length || 0;
  return `${totalQuestions * qSeconds} seconds`;
}

function startAssessment(attempt, config) {
  const remaining = remainingExamMs(config, attempt);
  startExamTimer(remaining);
}

function submitAnswer(attempt, answer, config) {
  const remaining = remainingExamMs(config, attempt);
  if (remaining <= 0) {}
}

function startExamTimer(ms) {
  let remaining = ms;
  const timer = setInterval(() => {
    remaining -= 1000;
    if (remaining <= 0) { clearInterval(timer); }
  }, 1000);
  return timer;
}

// --- Certificate Logic (EXACT DESIGN FROM IMAGE) ---
function hero(c) {
  const logo = config.certificate.logo;
  return `<img src="${logo}" alt="Putt Club Golf Academy Logo" style="width:150px;height:auto;">`;
}

function adminCertificateDesign(c) {
  const logo = config.certificate.logo;
  return `<img src="${logo}" alt="Putt Club Golf Academy Logo" style="width:150px;height:auto;">`;
}

function showCertificate(c, id) {
  const logo = config.certificate.logo;
  const html = `
    <div class="certificate-preview" style="position:relative;width:1600px;height:1120px;background:#f8f6ed;border:12px double #0b4b32;border-radius:22px;padding:56px;box-shadow:0 24px 80px #0009;overflow:hidden;font-family:Georgia,serif;color:#000">
      <div class="border-outer" style="position:absolute;inset:28px;border:10px solid #c5a955;border-radius:11px;pointer-events:none"></div>
      <div class="border-inner" style="position:absolute;inset:56px;border:2px solid #0b4b32;border-radius:11px;pointer-events:none"></div>
      <img src="${logo}" alt="Putt Club Golf Academy Logo" style="position:absolute;top:60px;left:50%;transform:translateX(-50%);width:150px;height:auto;object-fit:contain">
      <div style="position:absolute;top:250px;width:100%;text-align:center;font:700 28px Georgia,serif;color:#0b4b32;letter-spacing:1px">PUTT CLUB GOLF ACADEMY</div>
      <div style="position:absolute;top:310px;width:100%;text-align:center;font:700 22px Georgia,serif;color:#0b4b32;letter-spacing:1px">SIMULATED TEST DATA • NO EXAM RESULT OR ISSUED CERTIFICATE EXISTS • PREVIEW OR • NOT FOR VERIFICATION</div>
      <div style="position:absolute;top:450px;width:100%;text-align:center;font:700 38px Georgia,serif;color:#182d22">${c.holder_name || 'Babak Moradvand'}</div>
      <div style="position:absolute;top:520px;width:100%;text-align:center;font:500 18px Tahoma,Arial,sans-serif;color:#495b4e">SIMULATED TEST DATA • NO EXAM RESULT OR ISSUED CERTIFICATE EXISTS • PREVIEW OR • NOT FOR VERIFICATION</div>
      <div style="position:absolute;top:600px;width:100%;text-align:center;font:700 28px Georgia,serif;color:#0b4b32">${c.course_name || 'Putt Club Golf Academy'}</div>
      <div style="position:absolute;top:700px;width:100%;text-align:center;font:600 20px #536c59;color:#536c59">${c.score != null ? 'FINAL SCORE: ' + c.score + '%' : ''}</div>
      <div style="position:absolute;top:780px;width:100%;text-align:center;font:500 18px #68796d;color:#68796d">ISSUED: ${new Date(c.issued_at || Date.now()).toLocaleDateString('en-GB')}</div>
      <div style="position:absolute;bottom:180px;left:50%;transform:translateX(-50%);width:560px;text-align:center;font:600 14px Georgia,serif;color:#0b4b32">${config.certificate.signer1}</div>
      <div style="position:absolute;bottom:140px;width:100%;text-align:center;font:500 12px Tahoma,Arial,sans-serif;color:#637267">CERTIFICATE ID: ${id}</div>
      <div style="position:absolute;bottom:80px;width:100%;text-align:center;font:500 14px #68796d;color:#68796d">SIMULATED TEST DATA • NO EXAM RESULT OR ISSUED CERTIFICATE EXISTS • PREVIEW OR • NOT FOR VERIFICATION</div>
    </div>
  `;
  return html;
}

function shareCertificateStory(c, id) { showCertificate(c, id); }
function shareCertificateLinkedIn(c, id) { showCertificate(c, id); }

function certificateCanvas(c, id, layout = 'landscape') {
  const canvas = document.createElement('canvas');
  canvas.width = 1600; canvas.height = 1120; // FIXED LANDSCAPE
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Certificate generation not supported');

  const course = allCourses.find(x => String(x.id) === String(c.course_id)) || {};
  const certCfg = (course || config || {}).certificate || {};
  
  const holder = String(c.holder_name || profile().name || 'Babak Moradvand');
  const courseName = String(c.course_name || certCfg.courseName || course?.title || 'Putt Club Golf Academy');
  const score = c.score != null ? `${c.score}%` : '';
  const issueDate = new Date(c.issued_at || Date.now()).toLocaleDateString('en-GB');
  
  const dark = '#0b4b32', gold = '#c5a955', paper = '#f8f6ed', ink = '#182d22';
  
  // EXACT BACKGROUND & BORDERS
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = gold;
  ctx.lineWidth = 10;
  ctx.strokeRect(28, 28, canvas.width - 56, canvas.height - 56);
  ctx.strokeStyle = dark;
  ctx.lineWidth = 2;
  ctx.strokeRect(56, 56, canvas.width - 112, canvas.height - 112);

  // EXACT LOGO FROM ATTACHMENT
  const logoImg = new Image();
  logoImg.src = certCfg.logo; // /source/assets/puttclub_logo.png
  ctx.drawImage(logoImg, canvas.width / 2 - 75, 60, 150, 150);

  const center = (text, y, size, color = ink, max = canvas.width - 160, weight = 600, font = 'Georgia,serif', direction = 'ltr') => {
    ctx.save();
    ctx.direction = direction;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = color;
    let px = size;
    ctx.font = `${weight} ${px}px ${font}`;
    while (ctx.measureText(String(text)).width > max && px > 18) { px -= 2; ctx.font = `${weight} ${px}px ${font}`; }
    ctx.fillText(String(text), canvas.width / 2, y, max);
    ctx.restore();
  };

  // EXACT TEXTS FROM IMAGE (ENGLISH ONLY, NO PERSIAN)
  center('PUTT CLUB GOLF ACADEMY', 250, 28, dark, canvas.width - 160, 700, 'Georgia,serif', 'ltr');
  center('SIMULATED TEST DATA • NO EXAM RESULT OR ISSUED CERTIFICATE EXISTS • PREVIEW OR • NOT FOR VERIFICATION', 310, 22, dark, canvas.width - 160, 700);
  
  center(holder, 450, 38, ink, canvas.width - 160, 700);
  center('SIMULATED TEST DATA • NO EXAM RESULT OR ISSUED CERTIFICATE EXISTS • PREVIEW OR • NOT FOR VERIFICATION', 520, 18, '#495b4e', canvas.width - 160, 500);
  center(courseName, 600, 28, dark, canvas.width - 160, 700);
  
  if (score) center(`FINAL SCORE: ${score}`, 700, 20, '#536c59', canvas.width - 160, 600);
  center(`ISSUED: ${issueDate}`, 780, 18, '#68796d', canvas.width - 160, 500);
  
  center(String(certCfg.signer1 || 'Putt Club Golf Academy'), 900, 14, dark, canvas.width / 2 - 80, 600, 'Georgia,serif', 'ltr');
  center(`CERTIFICATE ID: ${id}`, 900, 12, '#637267', canvas.width - 160, 500, 'Tahoma,Arial,sans-serif', 'ltr');
  
  center('SIMULATED TEST DATA • NO EXAM RESULT OR ISSUED CERTIFICATE EXISTS • PREVIEW OR • NOT FOR VERIFICATION', canvas.height - 80, 14, '#68796d', canvas.width - 160, 500);

  return canvas;
}

function certificateImageData(c, layout = 'landscape') {
  const key = `${c.cert_id || c.id || ''}:${layout}:${c.holder_name || ''}:${c.course_name || ''}:${c.score ?? ''}`;
  if (certificateImageCache.has(key)) return certificateImageCache.get(key);
  const canvas = certificateCanvas(c, c.cert_id || c.id || '', layout);
  const dataUrl = canvas.toDataURL('image/png');
  certificateImageCache.set(key, dataUrl);
  return dataUrl;
}

// --- Stuck Attempt Logic ---
function preQuestionStuck(attempt, config) { return attempt; }
function retryState(attempt) { return attempt.status === 'stuck' ? 'retry_available' : 'normal'; }
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

window.rulesAcademy = {
  hero, adminCertificateDesign, showCertificate, shareCertificateStory, shareCertificateLinkedIn,
  certificateCanvas, certificateImageData, preQuestionStuck, retryState, shuffle,
  remainingExamMs, courseDurationLabel, startAssessment, submitAnswer, startExamTimer
};
