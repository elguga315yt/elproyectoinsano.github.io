document.querySelectorAll('.vignette-image-slot[data-slot="actividad"]').forEach(el => el.remove());
document.querySelectorAll('.img-input[data-target="actividad"]').forEach(el => el.remove());
document.querySelectorAll('.img-btn[data-target="actividad"]').forEach(el => el.remove());


function buildSummary() {
  const sections = [
    { title: '¿Por qué hablar de armas y drogas en el colegio?', selector: '#portada .bubble p' },
    { title: 'Opinión sobre Armas', selector: '#opiniones article:nth-child(1) .bubble p' },
    { title: 'Opinión sobre Drogas', selector: '#opiniones article:nth-child(2) .bubble p' },
    { title: 'Medidas de Prevención', selector: '#prevencion .measures' },
    { title: 'Actividad para el aula', selector: '#actividad .bubble p, #actividad .bubble ol' }
  ];

  let html = '';
  sections.forEach(s => {
    const nodes = document.querySelectorAll(s.selector);
    if (!nodes || nodes.length === 0) return;
    html += `<h4>${s.title}</h4>`;
    nodes.forEach(n => {
      html += `<div>${n.innerHTML}</div>`;
    });
  });
  return html;
}

const summaryModal = document.getElementById('summaryModal');
const summaryText = document.getElementById('summaryText');
const summaryBtn = document.getElementById('summaryBtn');
const closeModal = document.getElementById('closeModal');
const printModal = document.getElementById('printModal');

if (summaryBtn && summaryModal && summaryText) {
  summaryBtn.addEventListener('click', () => {
    summaryText.innerHTML = buildSummary();
    summaryModal.classList.remove('hidden');
    summaryModal.setAttribute('tabindex', '-1');
    summaryModal.focus();
  });
}

if (closeModal && summaryModal) {
  closeModal.addEventListener('click', () => summaryModal.classList.add('hidden'));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && summaryModal && !summaryModal.classList.contains('hidden')) {
      summaryModal.classList.add('hidden');
    }
  });
}

if (printModal && summaryText) {
  printModal.addEventListener('click', () => {
    const w = window.open('', '_blank');
    w.document.write(`<html><head><title>Resumen</title><style>body{font-family:Arial,Helvetica,sans-serif;padding:20px;line-height:1.45}</style></head><body>${summaryText.innerHTML}</body></html>`);
    w.document.close();
    w.print();
  });
}

const printBtn = document.getElementById('printBtn');
if (printBtn) {
  printBtn.addEventListener('click', () => {
    const content = buildSummary();
    const w = window.open('', '_blank');
    w.document.write(`<html><head><title>Resumen</title><style>body{font-family:Arial,Helvetica,sans-serif;padding:20px;line-height:1.45}</style></head><body>${content}</body></html>`);
    w.document.close();
    w.print();
  });
}

const downloadBtn = document.getElementById('downloadBtn');
if (downloadBtn) {
  downloadBtn.addEventListener('click', () => {
    const bubbles = document.querySelectorAll('.bubble');
    const text = bubbles.length
      ? Array.from(bubbles).map(b => b.innerText.trim()).filter(Boolean).join('\n\n')
      : 'Resumen vacío';
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'resumen_concientizacion.txt';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });
}

function iniciarJuego() {
  const preguntas = [
    {
      pregunta: "¿Qué es más efectivo para prevenir el consumo de drogas?",
      opciones: ["Castigos", "Educación y apoyo"],
      correcta: 1
    },
    {
      pregunta: "¿Qué hacer si ves un arma en el colegio?",
      opciones: ["Ignorarla", "Reportar a un adulto responsable"],
      correcta: 1
    },
    {
      pregunta: "¿Cuál es una señal de alerta en un estudiante?",
      opciones: ["Participación activa", "Aislamiento repentino"],
      correcta: 1
    }
  ];

  let puntaje = 0;
  preguntas.forEach((q, i) => {
    let respuesta = prompt(`${i+1}. ${q.pregunta}\nA) ${q.opciones[0]}\nB) ${q.opciones[1]}`);
    if (respuesta && respuesta.toUpperCase() === (q.correcta === 0 ? "A" : "B")) {
      puntaje++;
    }
  });

  alert(`Juego terminado. Tu puntaje: ${puntaje}/${preguntas.length}`);
}
