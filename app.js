const STATE = {
  lang: localStorage.getItem('pau_lang') || 'ca',
  tab: 'temario',
  activeTopicId: 'up1',
  activeTopicSubtab: 'teoria',
  activeChronoBlock: 'blocA',
  activeCommentTopic: 'up4',
  progress: JSON.parse(localStorage.getItem('pau_progress') || '{}')
};

const UI_STRINGS = {
  ca: {
    brandTitle: "Història d'Espanya",
    navCronologia: "Cronologia",
    navTemario: "Temari",
    navComentarios: "Comentaris",
    navTips: "Tips PAU",
    footerNote: "Currículum oficial PAU Illes Balears (UIB · Decret 43/2025). Progrés guardat automàticament al dispositiu.",
    resetProgress: "Reiniciar progrés",
    confirmReset: "Vols esborrar tot el teu progrés guardat?",
    chronoKicker: "Eix cronològic i pregunta A.4",
    chronoTitle: "Cronologia Històrica d'Espanya",
    chronoDesc: "Teoria cronològica estructurada i exercicis d'ordenació (de més antic a més recent) per blocs i global.",
    chronoGlobalTab: "Cronologia Global i Examen A.4",
    chronoOrderTitle: "Exercici d'ordenació cronològica (Estil PAU A.4)",
    chronoOrderHint: "Ordena els 4 esdeveniments de més antic (a dalt) a més recent (a baix) fent servir les fletxes.",
    checkOrder: "Comprovar ordre",
    newOrder: "Nou exercici aleatori",
    orderCorrect: "Correcte! (1 punt a la PAU). L'ordre cronològic és exacte.",
    orderWrong: "Incorrecte (0 punts a la PAU: cal encertar tots 4). Revisa les dates:",
    temarioKicker: "Unitats de Programació · PAU 2027",
    temarioTitle: "Temari Desenvolupat i Pràctica",
    temarioDesc: "Selecciona una unitat per estudiar la teoria completa, veure el vídeo, fer el test i practicar preguntes breus i temes llargs amb autocorrecció.",
    subTeoria: "1. Teoria i Vídeo",
    subTest: "2. Test del Tema",
    subPractica: "3. Preguntes i Temes (Autocorrecció)",
    videoTitle: "Vídeo explicatiu del tema",
    videoPending: "Vídeo pendent de publicació. Quan estigui pujat a YouTube apareixerà aquí automàticament.",
    writeHere: "Escriu aquí la teva resposta (es guarda automàticament)...",
    showCorrection: "Veure resposta model i corregir",
    hideCorrection: "Amagar correcció",
    markCompleted: "Marcar pregunta com a dominada",
    rubricTitle: "Autoavaluació segons criteris oficials UIB:",
    savedBadge: "Guardat",
    comentariosKicker: "Bloc B de l'examen · 3 punts",
    comentariosTitle: "Comentari Guiat de Fonts Històriques",
    comentariosDesc: "Pautes metodològiques oficials, guia de constitucions i els 50 documents i imatges dividits per temes.",
    tabPautas: "Pautes i Criteris PAU",
    tipsKicker: "Estratègia d'examen · 90 minuts",
    tipsTitle: "Tips per preparar i aprovar la PAU",
    tipsDesc: "Consells pràctics per a cada apartat de l'examen, gestió del temps i com sumar els punts extra d'Illes Balears."
  },
  es: {
    brandTitle: "Historia de España",
    navCronologia: "Cronología",
    navTemario: "Temario",
    navComentarios: "Comentarios",
    navTips: "Tips PAU",
    footerNote: "Currículo oficial PAU Illes Balears (UIB · Decreto 43/2025). Progreso guardado automáticamente en el dispositivo.",
    resetProgress: "Reiniciar progreso",
    confirmReset: "¿Quieres borrar todo tu progreso guardado?",
    chronoKicker: "Eje cronológico y pregunta A.4",
    chronoTitle: "Cronología Histórica de España",
    chronoDesc: "Teoría cronológica estructurada y ejercicios de ordenación (de más antiguo a más reciente) por bloques y global.",
    chronoGlobalTab: "Cronología Global y Examen A.4",
    chronoOrderTitle: "Ejercicio de ordenación cronológica (Estilo PAU A.4)",
    chronoOrderHint: "Ordena los 4 acontecimientos de más antiguo (arriba) a más reciente (abajo) usando las flechas.",
    checkOrder: "Comprobar orden",
    newOrder: "Nuevo ejercicio aleatorio",
    orderCorrect: "¡Correcto! (1 punto en la PAU). El orden cronológico es exacto.",
    orderWrong: "Incorrecto (0 puntos en la PAU: hay que acertar los 4). Revisa las fechas:",
    temarioKicker: "Unidades de Programación · PAU 2027",
    temarioTitle: "Temario Desarrollado y Práctica",
    temarioDesc: "Selecciona una unidad para estudiar la teoría completa, ver el vídeo, hacer el test y practicar preguntas breves y temas largos con autocorrección.",
    subTeoria: "1. Teoría y Vídeo",
    subTest: "2. Test del Tema",
    subPractica: "3. Preguntas y Temas (Autocorrección)",
    videoTitle: "Vídeo explicativo del tema",
    videoPending: "Vídeo pendiente de publicación. Cuando esté subido a YouTube aparecerá aquí automáticamente.",
    writeHere: "Escribe aquí tu respuesta (se guarda automáticamente)...",
    showCorrection: "Ver respuesta modelo y corregir",
    hideCorrection: "Ocultar corrección",
    markCompleted: "Marcar pregunta como dominada",
    rubricTitle: "Autoevaluación según criterios oficiales UIB:",
    savedBadge: "Guardado",
    comentariosKicker: "Bloque B del examen · 3 puntos",
    comentariosTitle: "Comentario Guiado de Fuentes Históricas",
    comentariosDesc: "Pautas metodológicas oficiales, guía de constituciones y los 50 documentos e imágenes divididos por temas.",
    tabPautas: "Pautas y Criterios PAU",
    tipsKicker: "Estrategia de examen · 90 minutos",
    tipsTitle: "Tips para preparar y aprobar la PAU",
    tipsDesc: "Consejos prácticos para cada apartado del examen, gestión del tiempo y cómo sumar los puntos extra de Illes Balears."
  }
};

function t(key) {
  return UI_STRINGS[STATE.lang][key] || key;
}

function saveProgress() {
  localStorage.setItem('pau_progress', JSON.stringify(STATE.progress));
  updateGlobalProgress();
}

function updateGlobalProgress() {
  const allTopics = [...(window.DATA_TEMAS_1_6 || []), ...(window.DATA_TEMAS_7_13 || [])];
  let totalItems = 0;
  let completedItems = 0;
  allTopics.forEach(topic => {
    (topic.practice || []).forEach(p => {
      totalItems++;
      if (STATE.progress[`done_${p.id}`]) completedItems++;
    });
  });
  const pct = totalItems > 0 ? Math.round((completedItems / totalItems) * 100) : 0;
  const el = document.getElementById('global-progress-text');
  if (el) el.textContent = `${pct}% (${completedItems}/${totalItems})`;
}

function setLanguage(lang) {
  STATE.lang = lang;
  localStorage.setItem('pau_lang', lang);
  document.documentElement.lang = lang;
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });
  renderCurrentView();
}

function navigateTo(tab) {
  STATE.tab = tab;
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === tab);
  });
  document.querySelectorAll('.view-section').forEach(sec => sec.classList.add('hidden'));
  document.getElementById(`view-${tab}`).classList.remove('hidden');
  renderCurrentView();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderCurrentView() {
  if (STATE.tab === 'cronologia') renderCronologia();
  if (STATE.tab === 'temario') renderTemario();
  if (STATE.tab === 'comentarios') renderComentarios();
  if (STATE.tab === 'tips') renderTips();
}

/* ================= CRONOLOGÍA ================= */
let currentChronoPool = [];

function initChronoExercise(events) {
  const shuffled = [...events].sort(() => Math.random() - 0.5).slice(0, 4);
  currentChronoPool = shuffled;
}

function moveChronoItem(idx, dir) {
  const target = idx + dir;
  if (target < 0 || target >= currentChronoPool.length) return;
  const temp = currentChronoPool[idx];
  currentChronoPool[idx] = currentChronoPool[target];
  currentChronoPool[target] = temp;
  renderChronoExerciseBox();
}

function checkChronoOrder() {
  const fb = document.getElementById('chrono-feedback');
  let isCorrect = true;
  for (let i = 0; i < currentChronoPool.length - 1; i++) {
    if (currentChronoPool[i].sortYear > currentChronoPool[i + 1].sortYear) {
      isCorrect = false;
      break;
    }
  }
  const sorted = [...currentChronoPool].sort((a, b) => a.sortYear - b.sortYear);
  const details = sorted.map(e => `<li><strong>${e.displayDate}</strong> — ${e[STATE.lang]}</li>`).join('');
  fb.innerHTML = isCorrect
    ? `<div class="correction-box"><strong>${t('orderCorrect')}</strong><ul>${details}</ul></div>`
    : `<div class="correction-box" style="border-left-color: var(--error)"><strong>${t('orderWrong')}</strong><ul>${details}</ul></div>`;
}

function renderChronoExerciseBox() {
  const container = document.getElementById('chrono-exercise-list');
  if (!container) return;
  container.innerHTML = currentChronoPool.map((ev, i) => `
    <div class="chrono-item">
      <span><strong>${i + 1}.</strong> ${ev[STATE.lang]}</span>
      <div class="chrono-controls">
        <button class="icon-btn" onclick="moveChronoItem(${i}, -1)" title="Pujar">↑</button>
        <button class="icon-btn" onclick="moveChronoItem(${i}, 1)" title="Baixar">↓</button>
      </div>
    </div>
  `).join('');
}

function renderCronologia() {
  const data = window.DATA_CRONOLOGIA || [];
  const view = document.getElementById('view-cronologia');
  const isGlobal = STATE.activeChronoBlock === 'global';
  const currentBlock = data.find(b => b.id === STATE.activeChronoBlock) || data[0];
  const eventsForExercise = isGlobal ? data.flatMap(b => b.events) : (currentBlock ? currentBlock.events : []);
  initChronoExercise(eventsForExercise);

  view.innerHTML = `
    <div class="page-header">
      <div class="page-kicker">${t('chronoKicker')}</div>
      <h1 class="page-title">${t('chronoTitle')}</h1>
      <p class="page-desc">${t('chronoDesc')}</p>
    </div>

    <div class="subnav">
      ${data.map(b => `
        <button class="pill-btn ${STATE.activeChronoBlock === b.id ? 'active' : ''}"
          onclick="STATE.activeChronoBlock='${b.id}'; renderCronologia();">
          ${b.title[STATE.lang]}
        </button>
      `).join('')}
      <button class="pill-btn ${isGlobal ? 'active' : ''}"
        onclick="STATE.activeChronoBlock='global'; renderCronologia();">
        ${t('chronoGlobalTab')}
      </button>
    </div>

    <div class="card">
      <h2 class="card-title">${t('chronoOrderTitle')}</h2>
      <p style="color:var(--text-muted); font-size:14px;">${t('chronoOrderHint')}</p>
      <div id="chrono-exercise-list" class="chrono-list"></div>
      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        <button class="btn-primary" onclick="checkChronoOrder()">${t('checkOrder')}</button>
        <button class="btn-secondary" onclick="renderCronologia()">${t('newOrder')}</button>
      </div>
      <div id="chrono-feedback"></div>
    </div>

    <div class="card">
      <h2 class="card-title">${isGlobal ? t('chronoGlobalTab') : currentBlock.title[STATE.lang]}</h2>
      <p style="margin-bottom:16px; color:var(--text-muted);">${isGlobal ? '' : currentBlock.summary[STATE.lang]}</p>
      <table class="timeline-table">
        <tbody>
          ${eventsForExercise.map(ev => `
            <tr>
              <td class="timeline-year">${ev.displayDate}</td>
              <td>${ev[STATE.lang]}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </div>
  `;
  renderChronoExerciseBox();
}

/* ================= TEMARIO ================= */
function renderTemario() {
  const topics = [...(window.DATA_TEMAS_1_6 || []), ...(window.DATA_TEMAS_7_13 || [])];
  const view = document.getElementById('view-temario');
  const topic = topics.find(tp => tp.id === STATE.activeTopicId) || topics[0];
  if (!topic) return;

  view.innerHTML = `
    <div class="page-header">
      <div class="page-kicker">${t('temarioKicker')}</div>
      <h1 class="page-title">${t('temarioTitle')}</h1>
      <p class="page-desc">${t('temarioDesc')}</p>
    </div>

    <div class="subnav">
      ${topics.map(tp => `
        <button class="pill-btn ${tp.id === topic.id ? 'active' : ''}"
          onclick="STATE.activeTopicId='${tp.id}'; renderTemario();">
          ${tp.shortTitle}
        </button>
      `).join('')}
    </div>

    <div class="card">
      <div class="page-kicker">${topic.period}</div>
      <h2 class="card-title" style="font-size:26px;">${topic.title[STATE.lang]}</h2>

      <div class="subnav" style="margin-top:16px; border-bottom:1px solid var(--border); padding-bottom:14px;">
        <button class="pill-btn ${STATE.activeTopicSubtab === 'teoria' ? 'active' : ''}"
          onclick="STATE.activeTopicSubtab='teoria'; renderTemario();">${t('subTeoria')}</button>
        <button class="pill-btn ${STATE.activeTopicSubtab === 'test' ? 'active' : ''}"
          onclick="STATE.activeTopicSubtab='test'; renderTemario();">${t('subTest')}</button>
        <button class="pill-btn ${STATE.activeTopicSubtab === 'practica' ? 'active' : ''}"
          onclick="STATE.activeTopicSubtab='practica'; renderTemario();">${t('subPractica')}</button>
      </div>

      <div id="topic-subview"></div>
    </div>
  `;

  const sub = document.getElementById('topic-subview');

  if (STATE.activeTopicSubtab === 'teoria') {
    const videoHtml = topic.youtubeId
      ? `<div class="video-responsive"><iframe src="https://www.youtube.com/embed/${topic.youtubeId}" allowfullscreen></iframe></div>`
      : `<div class="video-box"><strong>${t('videoTitle')}</strong><p style="font-size:13px; color:var(--text-muted); margin-top:4px;">${t('videoPending')}</p></div>`;

    sub.innerHTML = `
      ${videoHtml}
      <div class="theory-body">${topic.theory[STATE.lang]}</div>
    `;
  } else if (STATE.activeTopicSubtab === 'test') {
    sub.innerHTML = (topic.quiz || []).map((q, qi) => `
      <div class="quiz-item">
        <div class="quiz-q">${qi + 1}. ${q.q[STATE.lang]}</div>
        <div class="quiz-options" id="qopts-${qi}">
          ${q.options[STATE.lang].map((opt, oi) => `
            <button class="quiz-opt" onclick="answerQuiz(${qi}, ${oi}, ${q.answer})">${opt}</button>
          `).join('')}
        </div>
      </div>
    `).join('');
  } else if (STATE.activeTopicSubtab === 'practica') {
    sub.innerHTML = (topic.practice || []).map(p => {
      const savedText = STATE.progress[`text_${p.id}`] || '';
      const isDone = !!STATE.progress[`done_${p.id}`];
      return `
        <div class="practice-card">
          <div class="practice-header">
            <div>
              <span class="tag-type">${p.type[STATE.lang]}</span>
              <h3 style="font-size:16px; margin-top:8px;">${p.question[STATE.lang]}</h3>
            </div>
            <span id="saved-${p.id}" style="font-size:12px; color:var(--success);">${savedText ? t('savedBadge') : ''}</span>
          </div>

          <textarea class="practice-textarea" placeholder="${t('writeHere')}"
            oninput="saveAnswerText('${p.id}', this.value)">${savedText}</textarea>

          <div class="practice-actions">
            <button class="btn-primary" onclick="toggleCorrection('${p.id}')">${t('showCorrection')}</button>
            <label style="font-size:13px; display:flex; align-items:center; gap:6px; cursor:pointer;">
              <input type="checkbox" ${isDone ? 'checked' : ''} onchange="toggleDone('${p.id}', this.checked)">
              ${t('markCompleted')}
            </label>
          </div>

          <div id="corr-${p.id}" class="correction-box hidden">
            ${p.answer[STATE.lang]}
            <div class="checklist-rubric">
              <strong>${t('rubricTitle')}</strong>
              ${(p.rubric[STATE.lang] || []).map(r => `<label><input type="checkbox"> ${r}</label>`).join('')}
            </div>
          </div>
        </div>
      `;
    }).join('');
  }
}

function answerQuiz(qi, selected, correct) {
  const container = document.getElementById(`qopts-${qi}`);
  const buttons = container.querySelectorAll('.quiz-opt');
  buttons.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === correct) btn.classList.add('correct');
    else if (idx === selected) btn.classList.add('wrong');
  });
}

function saveAnswerText(id, val) {
  STATE.progress[`text_${id}`] = val;
  saveProgress();
  const badge = document.getElementById(`saved-${id}`);
  if (badge) badge.textContent = t('savedBadge');
}

function toggleCorrection(id) {
  const el = document.getElementById(`corr-${id}`);
  if (el) el.classList.toggle('hidden');
}

function toggleDone(id, checked) {
  STATE.progress[`done_${id}`] = checked;
  saveProgress();
}

/* ================= COMENTARIOS ================= */
function renderComentarios() {
  const data = window.DATA_COMENTARIOS || { pautas: { ca: '', es: '' }, groups: [] };
  const view = document.getElementById('view-comentarios');

  view.innerHTML = `
    <div class="page-header">
      <div class="page-kicker">${t('comentariosKicker')}</div>
      <h1 class="page-title">${t('comentariosTitle')}</h1>
      <p class="page-desc">${t('comentariosDesc')}</p>
    </div>

    <div class="subnav">
      <button class="pill-btn ${STATE.activeCommentTopic === 'pautas' ? 'active' : ''}"
        onclick="STATE.activeCommentTopic='pautas'; renderComentarios();">${t('tabPautas')}</button>
      ${data.groups.map(g => `
        <button class="pill-btn ${STATE.activeCommentTopic === g.id ? 'active' : ''}"
          onclick="STATE.activeCommentTopic='${g.id}'; renderComentarios();">${g.shortTitle}</button>
      `).join('')}
    </div>

    <div id="comments-body"></div>
  `;

  const body = document.getElementById('comments-body');
  if (STATE.activeCommentTopic === 'pautas') {
    body.innerHTML = `<div class="card theory-body">${data.pautas[STATE.lang]}</div>`;
    return;
  }

  const group = data.groups.find(g => g.id === STATE.activeCommentTopic) || data.groups[0];
  if (!group) return;

  body.innerHTML = `
    <h2 class="card-title" style="margin-bottom:16px;">${group.title[STATE.lang]}</h2>
    ${group.items.map(item => `
      <div class="card">
        <span class="tag-type">${item.type[STATE.lang]}</span>
        <h3 class="card-title" style="margin-top:8px;">${item.title[STATE.lang]}</h3>
        ${item.imageUrl ? `<img class="source-image" src="${item.imageUrl}" alt="${item.title[STATE.lang]}" loading="lazy">` : ''}
        ${item.text ? `<div class="source-quote">${item.text[STATE.lang]}<div class="source-caption">${item.caption[STATE.lang]}</div></div>` : `<div class="source-caption">${item.caption[STATE.lang]}</div>`}
        <button class="btn-secondary" style="margin-top:10px;" onclick="toggleCorrection('com-${item.id}')">${t('showCorrection')}</button>
        <div id="corr-com-${item.id}" class="correction-box hidden theory-body">
          ${item.solution[STATE.lang]}
        </div>
      </div>
    `).join('')}
  `;
}

/* ================= TIPS PAU ================= */
function renderTips() {
  const data = window.DATA_TIPS || { ca: '', es: '' };
  const view = document.getElementById('view-tips');
  view.innerHTML = `
    <div class="page-header">
      <div class="page-kicker">${t('tipsKicker')}</div>
      <h1 class="page-title">${t('tipsTitle')}</h1>
      <p class="page-desc">${t('tipsDesc')}</p>
    </div>
    <div class="card theory-body">${data[STATE.lang]}</div>
  `;
}

function resetAllProgress() {
  if (confirm(t('confirmReset'))) {
    STATE.progress = {};
    saveProgress();
    renderCurrentView();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  setLanguage(STATE.lang);
  updateGlobalProgress();
});
