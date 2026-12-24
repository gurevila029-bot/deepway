// === БИО-СИНГУЛЯРНОСТЬ 10-ГО ИЗМЕРЕНИЯ 500X (4-КАНАЛЬНЫЙ ПОЛИГРАФ ЛИЦА И ДЫХАНИЯ) ===
let camStream = null;
let camActive = false;
let prevEyesData = null, prevMouthData = null, prevBodyData = null;
let eyesScore = 100, mouthScore = 100, breathScore = 100, pokerfaceScore = 100;
let camInterval = null;

const hiddenVideo = document.createElement('video');
hiddenVideo.autoplay = true; hiddenVideo.playsInline = true;
hiddenVideo.width = 96; hiddenVideo.height = 72;

const hiddenCanvas = document.createElement('canvas');
hiddenCanvas.width = 96; hiddenCanvas.height = 72;
const hiddenCtx = hiddenCanvas.getContext('2d', { willReadFrequently: true });

function isHardModeUnlocked() {
  const isHell = (typeof ironmanActive !== 'undefined' && ironmanActive);
  const isHighLvl = (typeof st !== 'undefined' && st.level >= 500);
  return isHell || isHighLvl;
}

async function togglePokerfaceCam() {
  const btn = document.getElementById('pokerface-btn');
  if (!isHardModeUnlocked()) {
    document.getElementById('analysis-feedback').innerHTML = '<span style="color:#38bdf8;">📷 БИО-ПОЛИГРАФ 10D СПИТ: Он включится только на сложном уровне (Ур. 500+ или «Режим отчаянных»), чтобы сейчас ты мог играть спокойно без лишней нагрузки!</span>';
    return;
  }

  if (!camActive) {
    try {
      camStream = await navigator.mediaDevices.getUserMedia({ video: { width: 96, height: 72 }, audio: false });
      hiddenVideo.srcObject = camStream;
      camActive = true;
      eyesScore = mouthScore = breathScore = pokerfaceScore = 100;
      btn.classList.remove('off');
      btn.style.color = '#e879f9'; btn.style.borderColor = '#e879f9';
      btn.innerText = '📷 10D-СКАНЕР: ВКЛ';
      const hud = document.getElementById('bio-10d-hud');
      if (hud) hud.style.display = 'flex';
      camInterval = setInterval(analyze10DBiometrics, 250);
    } catch (e) {
      document.getElementById('analysis-feedback').innerHTML = '<span style="color:#fbbf24;">Камера не подключена — работаем в стандартном режиме.</span>';
    }
  } else {
    stopPokerfaceCam();
  }
}

function stopPokerfaceCam() {
  if (camInterval) clearInterval(camInterval);
  if (camStream) { camStream.getTracks().forEach(t => t.stop()); camStream = null; }
  camActive = false;
  prevEyesData = prevMouthData = prevBodyData = null;
  const btn = document.getElementById('pokerface-btn');
  if (btn) { btn.classList.add('off'); btn.style.color = ''; btn.style.borderColor = ''; btn.innerText = '📷 ПОКЕРФЕЙС: СПИТ'; }
  const hud = document.getElementById('bio-10d-hud');
  if (hud) hud.style.display = 'none';
}

function calcZoneDelta(curData, prevData) {
  let sum = 0;
  for (let i = 0; i < curData.length; i += 4) {
    sum += Math.abs(curData[i] - prevData[i]);
  }
  return sum / (curData.length / 4);
}

function analyze10DBiometrics() {
  if (!camActive || !isHardModeUnlocked()) { stopPokerfaceCam(); return; }
  try {
    hiddenCtx.drawImage(hiddenVideo, 0, 0, 96, 72);
    // 3 независимые зоны захвата: 1) Глаза и брови, 2) Губы и челюсть, 3) Плечи и дыхание
    const eyesFrame  = hiddenCtx.getImageData(28, 14, 40, 16).data;
    const mouthFrame = hiddenCtx.getImageData(32, 34, 32, 16).data;
    const bodyFrame  = hiddenCtx.getImageData(12, 52, 72, 18).data;

    if (prevEyesData && prevMouthData && prevBodyData) {
      const dEyes  = calcZoneDelta(eyesFrame, prevEyesData);
      const dMouth = calcZoneDelta(mouthFrame, prevMouthData);
      const dBody  = calcZoneDelta(bodyFrame, prevBodyData);

      eyesScore   = dEyes > 16  ? Math.max(0, eyesScore - 7)  : Math.min(100, eyesScore + 2);
      mouthScore  = dMouth > 15 ? Math.max(0, mouthScore - 8) : Math.min(100, mouthScore + 2);
      breathScore = dBody > 20  ? Math.max(0, breathScore - 6): Math.min(100, breathScore + 2);
      pokerfaceScore = Math.round((eyesScore * 0.4) + (mouthScore * 0.4) + (breathScore * 0.2));

      const elE = document.getElementById('bio-eyes');
      const elM = document.getElementById('bio-mouth');
      const elB = document.getElementById('bio-breath');
      const elT = document.getElementById('bio-total');

      if (elE) { elE.innerText = eyesScore + '%'; elE.style.color = eyesScore >= 75 ? '#10b981' : '#ef4444'; }
      if (elM) { elM.innerText = mouthScore + '%'; elM.style.color = mouthScore >= 75 ? '#10b981' : '#ef4444'; }
      if (elB) { elB.innerText = breathScore >= 75 ? 'РОВНЫЙ' : 'СБИТ'; elB.style.color = breathScore >= 75 ? '#38bdf8' : '#fbbf24'; }
      if (elT) { elT.innerText = pokerfaceScore + '%'; }

      const btn = document.getElementById('pokerface-btn');
      if (btn) btn.innerText = `📷 10D: ${pokerfaceScore}%`;
    }

    prevEyesData  = new Uint8ClampedArray(eyesFrame);
    prevMouthData = new Uint8ClampedArray(mouthFrame);
    prevBodyData  = new Uint8ClampedArray(bodyFrame);
  } catch (e) {}
}

// Влияние 10D-биометрии на диалог и награду на сложном уровне
if (typeof triggerHit === 'function') {
  const prevHit10D = triggerHit;
  triggerHit = function(isGood, msg) {
    if (camActive) {
      if (isGood && pokerfaceScore >= 85) {
        const curSIQ = Number(localStorage.getItem('singularity_iq_bonus') || 0) + 250;
        localStorage.setItem('singularity_iq_bonus', curSIQ);
        msg += ` [🌀 ЛЕДЯНОЙ ПОКЕРФЕЙС 10D (${pokerfaceScore}%): +250 S-IQ!]`;
      } else if (pokerfaceScore < 50) {
        msg += ` [⚠️ Дрогнула мимика (${pokerfaceScore}%): противник заметил твою реакцию!]`;
      }
    }
    prevHit10D(isGood, msg);
  };
}
