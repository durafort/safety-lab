const epis = [
  { icon: "🧤", name: "Luvas de proteção", purpose: "Protegem as mãos contra cortes, atrito, calor e contato com materiais agressivos.", use: "Indicadas para manuseio de peças, chapas, ferramentas e produtos compatíveis." },
  { icon: "🥽", name: "Óculos de proteção", purpose: "Evitam lesões nos olhos causadas por partículas, poeira e respingos.", use: "Essenciais em áreas com corte, lixamento, impacto e risco de projeção." },
  { icon: "🎧", name: "Protetor auricular", purpose: "Reduz a exposição ao ruído elevado e ajuda a prevenir perda auditiva.", use: "Obrigatório em setores com máquinas ruidosas e operação contínua." },
  { icon: "🥾", name: "Botas de segurança", purpose: "Protegem contra escorregões, quedas de objetos e perfurações no piso.", use: "Importantes em circulação fabril, áreas úmidas e operações com carga." },
  { icon: "😷", name: "Máscara respiratória", purpose: "Ajuda a filtrar poeiras, névoas e partículas presentes em certos processos.", use: "Usada em pintura, solda, mistura de produtos e ambientes com material suspenso." },
  { icon: "🦺", name: "Avental e vestimenta de proteção", purpose: "Protegem o corpo contra respingos, abrasão e contato com superfícies ou substâncias.", use: "Recomendados para atividades com calor, umidade, produtos ou sujeira intensa." }
];

const sectors = [
  {
    name: "Linha de produção",
    summary: "Operação contínua com máquinas, ruído e circulação intensa.",
    details: "Nesse setor, a atenção aos EPIs é fundamental por causa do risco mecânico, ruído e movimentação de materiais.",
    epis: [
      "Óculos de proteção para partículas e impactos",
      "Protetor auricular para ruído constante",
      "Botas de segurança contra escorregões e quedas de objetos",
      "Luvas adequadas ao tipo de peça manuseada"
    ]
  },
  {
    name: "Solda e manutenção",
    summary: "Calor, fagulhas, radiação e risco de queimaduras.",
    details: "Aqui o colaborador precisa de proteção reforçada para olhos, mãos, vias respiratórias e corpo.",
    epis: [
      "Máscara ou respirador adequado para fumos metálicos",
      "Óculos ou proteção facial para radiação e fagulhas",
      "Luvas térmicas ou específicas para solda",
      "Avental de proteção e botas de segurança"
    ]
  },
  {
    name: "Expedição e carga",
    summary: "Movimentação de mercadorias, empilhamento e circulação de equipamentos.",
    details: "A combinação de visibilidade, proteção dos pés e cuidado com as mãos evita lesões e acidentes logísticos.",
    epis: [
      "Botas de segurança para impacto e piso irregular",
      "Luvas para movimentação manual de cargas",
      "Colete ou vestimenta visível em áreas com tráfego interno",
      "Óculos quando houver risco de partículas ou poeira"
    ]
  },
  {
    name: "Qualidade e inspeção",
    summary: "Verificação de peças, contato com superfícies e deslocamento entre áreas.",
    details: "Mesmo em setores aparentemente tranquilos, a circulação por áreas produtivas exige EPIs básicos.",
    epis: [
      "Botas de segurança para circulação em área fabril",
      "Óculos de proteção quando próximo à produção",
      "Luvas leves para inspeção de materiais específicos"
    ]
  }
];

const quizQuestions = [
  {
    question: "Antes de entrar na linha de produção com ruído intenso, qual EPI não pode faltar?",
    options: ["Touca descartável", "Protetor auricular", "Apenas luvas", "Somente crachá"],
    answer: 1,
    feedback: "O protetor auricular é essencial para reduzir a exposição ao ruído elevado e proteger a audição."
  },
  {
    question: "Um colaborador vai manusear peças metálicas com risco de rebarba. Qual proteção é mais adequada?",
    options: ["Chinelo e camiseta", "Luvas de proteção adequadas", "Somente máscara", "Nenhum EPI se o serviço for rápido"],
    answer: 1,
    feedback: "As luvas corretas ajudam a evitar cortes e lesões nas mãos durante o manuseio."
  },
  {
    question: "Na área de solda, por que o uso de proteção visual é indispensável?",
    options: ["Para enxergar melhor as cores", "Para evitar poeira do escritório", "Para proteger contra fagulhas e radiação", "Apenas por exigência estética"],
    answer: 2,
    feedback: "A proteção visual evita lesões graves causadas por fagulhas, luminosidade intensa e radiação."
  },
  {
    question: "Se o piso estiver úmido e com circulação de materiais, qual EPI ajuda a prevenir escorregões e esmagamentos?",
    options: ["Boné", "Botas de segurança", "Máscara de tecido", "Protetor solar"],
    answer: 1,
    feedback: "As botas de segurança melhoram a estabilidade e protegem os pés em áreas com risco de impacto."
  },
  {
    question: "Qual atitude demonstra uma cultura correta de segurança na Durafort?",
    options: ["Usar EPI só quando o supervisor estiver olhando", "Compartilhar dúvidas e corrigir riscos antes da tarefa", "Ignorar regras em tarefas rápidas", "Retirar o EPI para ganhar agilidade"],
    answer: 1,
    feedback: "Segurança é responsabilidade coletiva. Identificar riscos e agir antes da tarefa evita acidentes."
  }
];

const state = {
  score: 0,
  currentQuestion: 0,
  answered: false,
  foundRisks: new Set(),
  employeeName: ""
};

const epiGrid = document.getElementById("epiGrid");
const sectorButtons = document.getElementById("sectorButtons");
const sectorDetails = document.getElementById("sectorDetails");
const scoreValue = document.getElementById("scoreValue");
const progressText = document.getElementById("progressText");
const progressFill = document.getElementById("progressFill");
const questionText = document.getElementById("questionText");
const quizOptions = document.getElementById("quizOptions");
const quizFeedback = document.getElementById("quizFeedback");
const nextQuestionBtn = document.getElementById("nextQuestionBtn");
const restartQuizBtn = document.getElementById("restartQuizBtn");
const simulatorFeedback = document.getElementById("simulatorFeedback");
const riskChecklist = document.getElementById("riskChecklist");
const chatWindow = document.getElementById("chatWindow");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const employeeForm = document.getElementById("employeeForm");
const employeeNameInput = document.getElementById("employeeName");
const employeeScore = document.getElementById("employeeScore");
const employeeStatus = document.getElementById("employeeStatus");
const certificateName = document.getElementById("certificateName");
const certificateResult = document.getElementById("certificateResult");

function normalizeText(value) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\w\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function hasAny(text, terms) {
  return terms.some((term) => text.includes(term));
}

function getTrainingStatus() {
  if (state.currentQuestion >= quizQuestions.length) {
    return state.score >= 70 ? "Concluído com destaque" : "Concluído";
  }
  return "Em andamento";
}

function renderEpis() {
  epiGrid.innerHTML = epis.map((epi) => `
    <article class="epi-card">
      <div class="epi-icon" aria-hidden="true">${epi.icon}</div>
      <h3>${epi.name}</h3>
      <p>${epi.purpose}</p>
      <p>${epi.use}</p>
      <span class="epi-tag">Uso orientado e consciente</span>
    </article>
  `).join("");
}

function renderSectorButtons() {
  sectorButtons.innerHTML = sectors.map((sector, index) => `
    <button class="sector-button ${index === 0 ? "active" : ""}" data-sector="${index}">
      <strong>${sector.name}</strong>
      <span>${sector.summary}</span>
      <small>Toque para ver EPIs obrigatórios</small>
    </button>
  `).join("");

  showSector(0);

  sectorButtons.querySelectorAll(".sector-button").forEach((button) => {
    button.addEventListener("click", () => {
      sectorButtons.querySelectorAll(".sector-button").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      showSector(Number(button.dataset.sector));
    });
  });
}

function showSector(index) {
  const sector = sectors[index];
  sectorDetails.innerHTML = `
    <h3>${sector.name}</h3>
    <p>${sector.details}</p>
    <ul class="sector-epi-list">
      ${sector.epis.map((item) => `<li>${item}</li>`).join("")}
    </ul>
  `;
}

function updateScoreboard() {
  scoreValue.textContent = state.score;
  employeeScore.textContent = `${state.score} pts`;
  certificateResult.textContent = `Pontuação atual: ${state.score} pontos`;

  const percentage = ((state.currentQuestion + 1) / quizQuestions.length) * 100;
  progressFill.style.width = `${Math.min(percentage, 100)}%`;
  progressText.textContent = state.currentQuestion < quizQuestions.length
    ? `Pergunta ${state.currentQuestion + 1} de ${quizQuestions.length}`
    : "Quiz concluído";

  employeeStatus.textContent = getTrainingStatus();
}

function renderQuestion() {
  if (state.currentQuestion >= quizQuestions.length) {
    questionText.textContent = "Treinamento concluído.";
    quizOptions.innerHTML = "";
    quizFeedback.innerHTML = `<strong>Missão finalizada.</strong> Você somou ${state.score} pontos. ${state.score >= 70 ? "Excelente trabalho com foco em segurança." : "Bom esforço. Vale revisar os conteúdos e tentar novamente para subir a pontuação."}`;
    nextQuestionBtn.disabled = true;
    progressFill.style.width = "100%";
    progressText.textContent = "Quiz concluído";
    updateCertificate();
    return;
  }

  const current = quizQuestions[state.currentQuestion];
  state.answered = false;
  questionText.textContent = current.question;
  quizFeedback.textContent = "Escolha a alternativa que representa a conduta mais segura.";
  nextQuestionBtn.disabled = true;

  quizOptions.innerHTML = current.options.map((option, index) => `
    <button class="option-btn" data-option="${index}">${option}</button>
  `).join("");

  quizOptions.querySelectorAll(".option-btn").forEach((button) => {
    button.addEventListener("click", () => handleAnswer(Number(button.dataset.option)));
  });

  updateScoreboard();
}

function handleAnswer(selectedIndex) {
  if (state.answered) return;

  const current = quizQuestions[state.currentQuestion];
  const buttons = [...quizOptions.querySelectorAll(".option-btn")];
  state.answered = true;

  buttons.forEach((button, index) => {
    if (index === current.answer) button.classList.add("correct");
    if (index === selectedIndex && index !== current.answer) button.classList.add("incorrect");
    button.disabled = true;
  });

  if (selectedIndex === current.answer) {
    state.score += 20;
    quizFeedback.innerHTML = `<strong>Resposta correta.</strong> ${current.feedback}`;
  } else {
    quizFeedback.innerHTML = `<strong>Resposta incorreta.</strong> ${current.feedback}`;
  }

  nextQuestionBtn.disabled = false;
  updateScoreboard();
  updateCertificate();
}

nextQuestionBtn.addEventListener("click", () => {
  state.currentQuestion += 1;
  renderQuestion();
});

restartQuizBtn.addEventListener("click", () => {
  state.score = 0;
  state.currentQuestion = 0;
  state.answered = false;
  renderQuestion();
  updateCertificate();
});

function setupSimulator() {
  document.querySelectorAll(".hotspot").forEach((hotspot) => {
    hotspot.addEventListener("click", () => {
      const risk = hotspot.dataset.risk;

      if (risk === "ok") {
        simulatorFeedback.innerHTML = "<strong>Ponto observado.</strong> Essa sinalização está correta. Continue procurando os erros ligados ao uso de EPIs.";
        return;
      }

      if (state.foundRisks.has(risk)) {
        simulatorFeedback.innerHTML = "<strong>Erro já identificado.</strong> Continue explorando a cena para encontrar os demais riscos.";
        return;
      }

      state.foundRisks.add(risk);
      hotspot.classList.add("found");
      const checklistItem = riskChecklist.querySelector(`[data-risk-item="${risk}"]`);
      if (checklistItem) checklistItem.classList.add("done");

      const messages = {
        ear: "Ambiente com ruído exige protetor auricular. Sem ele, o colaborador fica exposto a dano auditivo.",
        eye: "Sem óculos, partículas e respingos podem atingir os olhos e causar lesões graves.",
        foot: "O uso de bota de segurança evita lesões por impacto, perfuração e escorregões."
      };

      simulatorFeedback.innerHTML = `<strong>Risco identificado.</strong> ${messages[risk]}`;
      if (state.foundRisks.size === 3) {
        simulatorFeedback.innerHTML = "<strong>Cenário resolvido.</strong> Você encontrou todos os erros de EPI. Esse olhar preventivo faz diferença no dia a dia da fábrica.";
      }
    });
  });
}

function appendChatMessage(type, author, text) {
  const article = document.createElement("article");
  article.className = `chat-message ${type}`;
  article.innerHTML = `<strong>${author}</strong><p>${text}</p>`;
  chatWindow.appendChild(article);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function buildSectorReply(sector) {
  return `${sector.name}: ${sector.details} EPIs mais comuns nesse setor: ${sector.epis.join(", ")}.`;
}

function getChatbotReply(message) {
  const text = normalizeText(message);

  if (!text) {
    return "Escreva sua dúvida sobre EPIs, setor, risco ou regra de segurança.";
  }

  if (hasAny(text, ["oi", "ola", "bom dia", "boa tarde", "boa noite"])) {
    return "Olá. Posso ajudar com EPIs, riscos por setor, regras de segurança e consequências do uso incorreto.";
  }

  if (hasAny(text, ["por que devo usar epi", "por que usar epi", "por que usar epis", "qual a importancia do epi", "importancia do epi", "importancia dos epis", "para que serve o epi", "para que servem os epis"])) {
    return "Você deve usar EPIs porque eles reduzem o risco de lesões graves no trabalho, como cortes, queimaduras, perda auditiva, problemas respiratórios e acidentes com impacto. Na prática, o EPI protege sua saúde, ajuda a evitar afastamentos e reforça a segurança de toda a equipe.";
  }

  if (hasAny(text, ["nao usar epi", "sem epi", "consequencia", "penalidade", "o que acontece se nao usar"])) {
    return "Não usar EPI aumenta muito a chance de acidente e pode causar lesões imediatas ou danos acumulados ao longo do tempo. Além do risco à saúde, isso descumpre as regras de segurança e compromete a proteção da equipe no ambiente fabril.";
  }

  if (hasAny(text, ["linha de producao", "producao"])) {
    return buildSectorReply(sectors[0]);
  }

  if (hasAny(text, ["solda", "soldagem", "manutencao", "fagulha"])) {
    return buildSectorReply(sectors[1]);
  }

  if (hasAny(text, ["expedicao", "carga", "estoque", "mercadoria"])) {
    return buildSectorReply(sectors[2]);
  }

  if (hasAny(text, ["qualidade", "inspecao", "inspecionar"])) {
    return buildSectorReply(sectors[3]);
  }

  if (hasAny(text, ["oculos", "olhos", "visao"])) {
    return "Os óculos de proteção servem para evitar que partículas, poeira, fagulhas ou respingos atinjam os olhos. Eles são muito importantes em operações com corte, impacto, lixamento e proximidade com máquinas.";
  }

  if (hasAny(text, ["luva", "luvas", "maos", "mãos"])) {
    return "As luvas de proteção ajudam a evitar cortes, abrasão e contato perigoso com materiais. O tipo de luva deve combinar com a atividade, porque usar a luva errada também pode gerar risco.";
  }

  if (hasAny(text, ["protetor auricular", "audição", "audicao", "ruido", "barulho"])) {
    return "O protetor auricular deve ser usado em ambientes com ruído elevado para preservar a audição. Esse cuidado é importante porque o dano auditivo pode surgir aos poucos e muitas vezes não tem reversão.";
  }

  if (hasAny(text, ["bota", "bota de seguranca", "calcado", "calçado", "pe", "pé"])) {
    return "A bota de segurança protege contra escorregões, perfurações e queda de objetos sobre os pés. Em área fabril, calçado comum não oferece o nível de proteção necessário.";
  }

  if (hasAny(text, ["mascara", "máscara", "respirar", "poeira", "fumos", "respiratoria"])) {
    return "A máscara ou o respirador ajudam a reduzir a entrada de poeiras, névoas e partículas no sistema respiratório. Ela é especialmente importante em processos com material suspenso, solda e atividades com resíduos finos.";
  }

  if (hasAny(text, ["avental", "vestimenta", "roupa de protecao", "roupa de proteção"])) {
    return "O avental e a vestimenta de proteção ajudam a proteger o corpo contra respingos, abrasão, calor e sujeira intensa. São indicados em atividades com maior contato com superfícies, produtos ou calor.";
  }

  if (hasAny(text, ["quais epis", "qual epi", "que epi usar", "qual equipamento usar"])) {
    return "O EPI correto depende do setor e da tarefa. Se você me disser a área, como produção, solda, expedição ou qualidade, eu consigo orientar com mais precisão.";
  }

  if (hasAny(text, ["regra", "norma", "seguranca", "segurança"])) {
    return "A regra principal é nunca iniciar a atividade sem o EPI exigido para o setor e para a tarefa. Também é importante verificar se o equipamento está em boas condições e comunicar qualquer irregularidade antes de começar o trabalho.";
  }

  return "Posso responder melhor se você disser o setor, o risco ou o EPI sobre o qual quer saber. Exemplos: por que usar EPIs, qual EPI usar na solda, para que servem os óculos ou o que acontece se eu trabalhar sem EPI.";
}

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const message = chatInput.value.trim();
  if (!message) return;

  appendChatMessage("user", "Você", message);
  chatInput.value = "";

  window.setTimeout(() => {
    appendChatMessage("bot", "Assistente", getChatbotReply(message));
  }, 350);
});

function updateCertificate() {
  const name = state.employeeName || "Aguardando nome do colaborador";
  certificateName.textContent = name;
  certificateResult.textContent = `Pontuação atual: ${state.score} pontos`;
  employeeScore.textContent = `${state.score} pts`;
  employeeStatus.textContent = getTrainingStatus();
}

employeeForm.addEventListener("submit", (event) => {
  event.preventDefault();
  state.employeeName = employeeNameInput.value.trim() || "Aguardando nome do colaborador";
  updateCertificate();
});

renderEpis();
renderSectorButtons();
renderQuestion();
setupSimulator();
updateCertificate();
