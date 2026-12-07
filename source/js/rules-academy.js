// --- Rules Academy JS ---
// Updated to include English text, PNG logo, and question time fixes.

const config = {
  questionSeconds: 30, // Default per question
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

// --- Helper Functions ---
function formatTime(ms) {
  const s = Math.floor(ms / 1000);
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m}:${sec < 10 ? '0' : ''}${sec}`;
}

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
  // ... logic for starting assessment ...
}

function submitAnswer(attempt, answer, config) {
  // ... logic for submitting answer ...
  const remaining = remainingExamMs(config, attempt);
  if (remaining <= 0) {
    // Handle timeout
  }
}

function startExamTimer(ms) {
  let remaining = ms;
  const timer = setInterval(() => {
    remaining -= 1000;
    if (remaining <= 0) {
      clearInterval(timer);
      // Handle exam end
    }
    // Update UI
  }, 1000);
  return timer;
}

// --- Certificate Logic ---
function hero(c) {
  // Hero section with PNG logo
  const logo = config.certificate.logo.replace('.webp', '.png');
  return `<img src="${logo}" alt="Putt Club Golf Academy Logo" style="width:100px;height:auto;">`;
}

function adminCertificateDesign(c) {
  // Admin design with PNG logo
  const logo = config.certificate.logo.replace('.webp', '.png');
  return `<img src="${logo}" alt="Putt Club Golf Academy Logo" style="width:120px;height:auto;">`;
}

function showCertificate(c, id) {
  // Show certificate preview with English text and PNG logo
  const logo = config.certificate.logo.replace('.webp', '.png');
  const html = `
    <div class="certificate-preview">
      <img src="${logo}" alt="Putt Club Golf Academy Logo" style="width:150px;height:auto;">
      <h2>SIMULATED TEST DATA</h2>
      <p>•</p>
      <h2>NO EXAM RESULT OR ISSUED CERTIFICATE EXISTS</h2>
      <p>•</p>
      <h2>PREVIEW OR • NOT FOR VERIFICATION</h2>
      <p>Holder: ${c.holder_name || profile().name}</p>
      <p>Course: ${c.course_name || config.certificate.courseName}</p>
      <p>ID: ${id}</p>
    </div>
  `;
  // Render logic here...
  return html;
}

function shareCertificateStory(c, id) {
  // Story mode removed, forced landscape
  showCertificate(c, id);
}

function shareCertificateLinkedIn(c, id) {
  // LinkedIn sharing
  showCertificate(c, id);
}

function certificateCanvas(c, id, layout = 'landscape') {
  const story = layout === 'story';
  const canvas = document.createElement('canvas');
  canvas.width = story ? 1080 : 1600;
  canvas.height = story ? 1920 : 1120;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Certificate generation not supported in this browser.');

  const course = allCourses.find(x => String(x.id) === String(c.course_id)) || {};
  const certCfg = (course || config || {}).certificate || {};
  const manual = c.issue_type === 'manual';
  
  const holder = String(c.holder_name || profile().name || 'Golf Academy Member');
  const courseName = String(c.course_name || certCfg.courseName || course?.title || 'Putt Club Golf Academy');
  const title = String(manual ? (c.award_title || 'CERTIFICATE OF ACADEMY') : (certCfg.title || 'CERTIFICATE OF COMPLETION'));
  const score = c.score != null ? `${c.score}%` : '';
  const issueDate = new Date(c.issued_at || Date.now()).toLocaleDateString('en-GB');
  
  const dark = '#0b4b32', gold = '#c5a955', paper = '#f8f6ed', ink = '#182d22';
  
  // Draw background and borders (Landscape)
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = gold;
  ctx.lineWidth = 10;
  ctx.strokeRect(28, 28, canvas.width - 56, canvas.height - 56);
  ctx.strokeStyle = dark;
  ctx.lineWidth = 2;
  ctx.strokeRect(56, 56, canvas.width - 112, canvas.height - 112);

  // Logo (PNG)
  const logoImg = new Image();
  logoImg.src = certCfg.logo.replace('.webp', '.png');
  ctx.drawImage(logoImg, canvas.width / 2 - 75, 60, 150, 150);

  // Center Text Function
  const center = (text, y, size, color = ink, max = canvas.width - 160, weight = 600, font = 'Georgia,serif', direction = 'ltr') => {
    ctx.save();
    ctx.direction = direction;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = color;
    let px = size;
    ctx.font = `${weight} ${px}px ${font}`;
    while (ctx.measureText(String(text)).width > max && px > 18) {
      px -= 2;
      ctx.font = `${weight} ${px}px ${font}`;
    }
    ctx.fillText(String(text), canvas.width / 2, y, max);
    ctx.restore();
  };

  // Draw English Preview Text
  center('PUTT CLUB GOLF ACADEMY', 250, 28, dark, canvas.width - 160, 700, 'Georgia,serif', 'ltr');
  center('SIMULATED TEST DATA • NO EXAM RESULT OR ISSUED CERTIFICATE EXISTS • PREVIEW OR • NOT FOR VERIFICATION', 310, 22, dark, canvas.width - 160, 700);
  
  // Draw Holder and Course
  center(holder, 450, 38, ink, canvas.width - 160, 700);
  center('SIMULATED TEST DATA • NO EXAM RESULT OR ISSUED CERTIFICATE EXISTS • PREVIEW OR • NOT FOR VERIFICATION', 520, 18, '#495b4e', canvas.width - 160, 500);
  center(courseName, 600, 28, dark, canvas.width - 160, 700);
  
  // Score and Issue Date
  if (score) center(`FINAL SCORE: ${score}`, 700, 20, '#536c59', canvas.width - 160, 600);
  center(`ISSUED: ${issueDate}`, 780, 18, '#68796d', canvas.width - 160, 500);
  
  // Signatures and ID
  center(String(certCfg.signer1 || 'Putt Club Golf Academy'), 900, 14, dark, canvas.width / 2 - 80, 600, 'Georgia,serif', 'ltr');
  center(`CERTIFICATE ID: ${id}`, 900, 12, '#637267', canvas.width - 160, 500, 'Tahoma,Arial,sans-serif', 'ltr');
  
  // Final English Preview Overlay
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
function preQuestionStuck(attempt, config) {
  // Logic for stuck attempt
  return attempt;
}

function retryState(attempt) {
  // Logic for retry state
  return attempt.status === 'stuck' ? 'retry_available' : 'normal';
}

function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
  return array;
}

// Export functions if needed
window.rulesAcademy = {
  hero, adminCertificateDesign, showCertificate, shareCertificateStory, shareCertificateLinkedIn,
  certificateCanvas, certificateImageData, preQuestionStuck, retryState, shuffle,
  remainingExamMs, courseDurationLabel, startAssessment, submitAnswer, startExamTimer
};
