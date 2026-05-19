// Sistema de Atendimento com IA Simulada - DentalIA

// ==================== Base de Conhecimento IA ====================
const AIResponses = {
    marcar: [
        "Ótimo! Vejo que você quer marcar uma consulta. 📋 Preencha o formulário ao lado com seus dados e escolha o serviço que precisa. Qual tipo de atendimento você está buscando?",
        "Perfeito! Para agendar sua consulta, use o formulário 'Nova Consulta' ao lado. Temos disponibilidade em vários horários. Qual período do dia é melhor para você?",
        "Claro! Vou ajudá-lo a agendar. Temos horários disponíveis em nossa clínica. Qual serviço você gostaria de agendar?"
    ],
    remarcar: [
        "Sem problema! Posso ajudá-lo a remarcar. Qual consulta você gostaria de alterar? Você pode usar o botão 'Remarcar' na lista de consultas abaixo.",
        "Entendo que você quer ajustar o horário. Qual é a data e horário atual da sua consulta?",
        "Claro, podemos mudar a data ou horário. Use o botão 'Remarcar' na sua consulta agendada ou me informe a nova data desejada."
    ],
    horario: [
        "Temos vários horários disponíveis! 🕐 Funcionamos de segunda a sexta: 09:00, 10:00, 11:00, 14:00, 15:00, 16:00 e 17:00. Qual você prefere?",
        "Dispomos de períodos matutinos (09:00-11:00) e vespertinos (14:00-17:00). Qual período combina melhor com sua rotina?",
        "Qual horário se encaixa melhor na sua agenda? Temos manhã ou tarde disponíveis."
    ],
    limpeza: [
        "Limpeza dental é ótimo! 😊 É um procedimento importante para manter a saúde bucal. Nossos dentistas fazem uma limpeza profunda e remoção de tártaro. Quando você gostaria de vir?",
        "A limpeza dental remove tártaro e placa bacteriana, prevenindo cáries e doenças gengivais. Você gostaria de agendar? Temos horários disponíveis.",
        "Excelente escolha! A higienização profissional é fundamental. Qual data e horário funcionam para você?"
    ],
    retorno: [
        "Ótimo! Agendamentos de retorno são essenciais para acompanhar o progresso do tratamento. 📅 Quando você gostaria de voltar para a reavaliação?",
        "Entendo, você precisa fazer o acompanhamento. Para continuidade do seu tratamento, vamos marcar a data. Quando você está disponível?",
        "Perfeito! Seu retorno é importante. Qual data e horário funcionam melhor para você?"
    ],
    urgencia: [
        "Oh, sinto ouvir que você está com dor! 😟 Precisamos atender sua urgência rapidamente. Você tem disponibilidade para vir hoje ou amanhã? Fazemos atendimento de emergência.",
        "Dores dentárias precisam de atenção rápida. Vou agendar você com prioridade! Qual horário hoje ou amanhã você poderia vir?",
        "Entendo a urgência! Temos disponibilidade para casos de emergência. Quando você poderia vir para uma avaliação?",
        "Seu conforto é nossa prioridade! 🚨 Podemos agendar uma consulta de urgência. Qual é sua disponibilidade nos próximos dias?"
    ],
    saudacao: [
        "Olá! Bem-vindo à clínica DentalIA! 👋 Como posso ajudá-lo com sua saúde bucal hoje?",
        "Oi! Sou a secretária virtual da DentalIA. Como você está? Em que posso ser útil?",
        "Bem-vindo! Estou por aqui para ajudar. O que você precisa - marcar uma consulta, tirar dúvidas ou remarcar?"
    ],
    agradecimento: [
        "De nada! Fico feliz em ajudar. 😊 Se precisar de qualquer coisa mais, é só chamar!",
        "Fico contente! Estou sempre aqui para você. Há mais algo que eu possa fazer?",
        "Por nada! É um prazer ajudar. Precisa de mais informações ou quer finalizar o agendamento?"
    ],
    cancelamento: [
        "Entendo que você gostaria de cancelar. Qual consulta você gostaria de cancelar? Use o botão 'Deletar' na lista abaixo.",
        "Sem problema! Você pode remover a consulta usando o botão 'Deletar' na sua agenda.",
        "Claro, posso ajudar a cancelar. Qual é a data e horário da consulta que você gostaria de remover?"
    ],
    informacoes: [
        "Claro! A clínica funciona de segunda a sexta, das 9h às 17h. Realizamos limpeza dental, tratamentos, urgências e mais. O que você gostaria de saber?",
        "Somos uma clínica odontológica com atendimento humanizado. Oferecemos diversos serviços como limpeza, tratamento de cáries, retornos e atendimento de urgência. Como posso ajudar?",
        "Temos uma equipe qualificada pronta para atendê-lo! Realizamos diversos procedimentos. O que você gostaria de saber sobre nossos serviços?"
    ],
    endereco: [
        "Você pode nos encontrar em nossa clínica. Para mais informações de localização, entre em contato conosco pelo telefone.",
        "Nossa clínica está localizada na região central. Se precisar do endereço exato, você pode ligar para a recepção.",
        "Para informações de localização, recomendo entrar em contato direto com a recepção da clínica."
    ],
    default: [
        "Entendi sua mensagem! 🤔 Para agendar uma consulta, use o formulário ao lado ou me diga qual serviço você precisa. Posso ajudar com agendamentos, dúvidas sobre horários ou urgências.",
        "Claro! Estou aqui para ajudar. Você pode querer marcar uma consulta, remarcar um agendamento ou tirar dúvidas? Me conte mais!",
        "Entendido! Para melhor atendê-lo, você poderia especificar um pouco mais? Você quer marcar consulta, saber sobre horários ou tem alguma urgência?"
    ]
};

// ==================== Padrões de Intenção (NLP Simulado) ====================
const IntentPatterns = {
    marcar: {
        keywords: ['marcar', 'agendar', 'schedule', 'agend', 'consulta', 'appointment', 'disponível', 'disponivel', 'horário', 'horario', 'quando vir'],
        weight: 1.0
    },
    remarcar: {
        keywords: ['remarcar', 'mudar', 'trocar', 'alterar', 'adiar', 'reschedule', 'mover', 'outra data', 'outro horário', 'outro horario'],
        weight: 0.95
    },
    cancelamento: {
        keywords: ['cancelar', 'remover', 'deletar', 'cancel', 'remova', 'tire', 'tirar', 'sumir'],
        weight: 0.9
    },
    horario: {
        keywords: ['horário', 'horario', 'hora', 'time', 'qual hora', 'que horas', 'disponível', 'disponivel', 'aberto', 'funciona'],
        weight: 0.85
    },
    limpeza: {
        keywords: ['limpeza', 'cleaning', 'limpar', 'clean', 'profilaxia', 'tártaro', 'tartar'],
        weight: 0.9
    },
    retorno: {
        keywords: ['retorno', 'volta', 'follow-up', 'voltar', 'reavaliação', 'reavaliar', 'controle', 'acompanhamento', 'próxima'],
        weight: 0.9
    },
    urgencia: {
        keywords: ['urgência', 'urgencia', 'dor', 'dente', 'emergency', 'pain', 'ache', 'dói', 'doi', 'duele', 'emergência', 'emergencia', 'rápido', 'rapido', 'urgente'],
        weight: 0.95
    },
    saudacao: {
        keywords: ['oi', 'olá', 'ola', 'opa', 'e aí', 'hey', 'hello', 'hi', 'opa', 'tudo bem', 'como vai', 'bem-vindo', 'bemvindo'],
        weight: 0.7
    },
    agradecimento: {
        keywords: ['obrigad', 'thanks', 'valeu', 'vlw', 'flw', 'agradeço', 'muito obrigad', 'obrigad', 'thank'],
        weight: 0.8
    },
    informacoes: {
        keywords: ['informação', 'informacao', 'informar', 'saber', 'quero saber', 'me diz', 'me diga', 'qual', 'o que', 'quando', 'como funciona'],
        weight: 0.75
    },
    endereco: {
        keywords: ['endereço', 'endereco', 'localização', 'localizacao', 'local', 'aonde', 'onde fica', 'rua', 'av', 'avenida'],
        weight: 0.85
    }
};
let appointments = JSON.parse(localStorage.getItem('appointments')) || [
    {
        id: 1,
        name: 'João Silva',
        phone: '(11) 98765-4321',
        service: 'Limpeza Dental',
        date: new Date().toISOString().split('T')[0],
        time: '14:00'
    },
    {
        id: 2,
        name: 'Maria Santos',
        phone: '(11) 99876-5432',
        service: 'Retorno',
        date: new Date().toISOString().split('T')[0],
        time: '15:30'
    }
];

let conversationHistory = [];
let appointmentIdCounter = JSON.parse(localStorage.getItem('appointmentIdCounter')) || 3;

// ==================== DOM Elements ====================
const chatInput = document.getElementById('chatInput');
const sendBtn = document.getElementById('sendBtn');
const chatMessages = document.getElementById('chatMessages');
const appointmentForm = document.getElementById('appointmentForm');
const appointmentsList = document.getElementById('appointmentsList');
const appointmentsTable = document.getElementById('appointmentsTable');
const appointmentsCount = document.getElementById('appointmentsCount');
const patientsCards = document.getElementById('patientsCards');

// ==================== Inicialização ====================
document.addEventListener('DOMContentLoaded', () => {
    loadAppointments();
    setupEventListeners();
    setMinDateToToday();
});

function setupEventListeners() {
    sendBtn.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });
    appointmentForm.addEventListener('submit', handleFormSubmit);
}

function setMinDateToToday() {
    const dateInput = document.getElementById('appointmentDate');
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
}

// ==================== Chat ====================
function sendMessage() {
    const message = chatInput.value.trim();
    
    if (!message) return;

    // Adicionar mensagem do usuário
    addMessageToChat(message, 'user');
    chatInput.value = '';
    sendBtn.disabled = true;

    // Mostrar typing indicator
    showTypingIndicator();

    // Simular delay de digitação (500-1500ms baseado no tamanho da resposta)
    const delayTime = 600 + Math.random() * 1000;
    
    setTimeout(() => {
        removeTypingIndicator();
        const response = generateAIResponse(message);
        addMessageToChat(response, 'bot');
        sendBtn.disabled = false;
    }, delayTime);
}

function addMessageToChat(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}-message`;

    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.textContent = text;

    messageDiv.appendChild(contentDiv);
    chatMessages.appendChild(messageDiv);

    // Scroll automático para última mensagem
    chatMessages.scrollTop = chatMessages.scrollHeight;

    // Guardar no histórico
    conversationHistory.push({
        text: text,
        sender: sender,
        timestamp: new Date()
    });
}

function showTypingIndicator() {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message bot-message';
    messageDiv.id = 'typing-indicator';

    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content typing-content';
    contentDiv.innerHTML = `
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
        <span class="typing-dot"></span>
    `;

    messageDiv.appendChild(contentDiv);
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function removeTypingIndicator() {
    const typingIndicator = document.getElementById('typing-indicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

function generateAIResponse(userMessage) {
    const lowerMessage = userMessage.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

    // Análise de intenção com scoring
    let bestIntent = null;
    let bestScore = 0;

    for (const [intent, pattern] of Object.entries(IntentPatterns)) {
        let score = 0;
        
        for (const keyword of pattern.keywords) {
            if (lowerMessage.includes(keyword)) {
                score += pattern.weight;
            }
        }

        if (score > bestScore) {
            bestScore = score;
            bestIntent = intent;
        }
    }

    // Se nenhuma intenção clara foi detectada
    if (bestScore < 0.5 || !bestIntent) {
        return getRandomResponse(AIResponses.default);
    }

    // Respostas contextualizadas
    const responseKey = bestIntent;
    if (AIResponses[responseKey]) {
        let response = getRandomResponse(AIResponses[responseKey]);
        
        // Adiciona contexto baseado em dados reais
        if (responseKey === 'horario' && appointments.length > 0) {
            const nextAppointment = appointments[0];
            response = `${response} Sua próxima consulta é com ${nextAppointment.name} às ${nextAppointment.time}.`;
        }

        if (responseKey === 'marcar') {
            response = response + ` 📝 Atualmente temos ${appointments.length} consultas agendadas.`;
        }

        return response;
    }

    return getRandomResponse(AIResponses.default);
}

function containsKeywords(text, keywords) {
    return keywords.some(keyword => text.includes(keyword));
}

function getRandomResponse(responseArray) {
    return responseArray[Math.floor(Math.random() * responseArray.length)];
}

// ==================== Formulário de Consulta ====================
function handleFormSubmit(e) {
    e.preventDefault();

    const name = document.getElementById('patientName').value.trim();
    const phone = document.getElementById('patientPhone').value.trim();
    const service = document.getElementById('serviceType').value;
    const date = document.getElementById('appointmentDate').value;
    const time = document.getElementById('appointmentTime').value;

    if (!name || !phone || !service || !date || !time) {
        alert('Por favor, preencha todos os campos do formulário.');
        return;
    }

    // Criar nova consulta
    const newAppointment = {
        id: appointmentIdCounter++,
        name: name,
        phone: phone,
        service: service,
        date: date,
        time: time
    };

    appointments.push(newAppointment);
    saveAppointments();

    // Adicionar mensagem no chat
    addMessageToChat(`🎉 Consultei nosso sistema e consegui agendar uma ${service} para você em ${formatDate(date)} às ${time}!`, 'bot');

    // Limpar formulário
    appointmentForm.reset();

    // Atualizar listas
    loadAppointments();
}

// ==================== Gerenciamento de Consultas ====================
function loadAppointments() {
    renderAppointmentsTable();
    renderPatientsCards();
    updateAppointmentsCount();
}

function renderAppointmentsTable() {
    if (appointments.length === 0) {
        appointmentsList.innerHTML = '<tr class="empty-state"><td colspan="6">Nenhuma consulta agendada. Preencha o formulário acima para criar uma.</td></tr>';
        return;
    }

    appointmentsList.innerHTML = appointments.map(apt => `
        <tr>
            <td><strong>${apt.name}</strong></td>
            <td>${apt.phone}</td>
            <td><span style="background-color: var(--primary-light); color: var(--primary-color); padding: 0.25rem 0.75rem; border-radius: 20px; font-size: 0.85rem; font-weight: 500;">${apt.service}</span></td>
            <td>${formatDate(apt.date)}</td>
            <td><strong>${apt.time}</strong></td>
            <td>
                <div class="action-buttons">
                    <button class="btn-reschedule" onclick="rescheduleAppointment(${apt.id})">Remarcar</button>
                    <button class="btn-delete" onclick="deleteAppointment(${apt.id})">Deletar</button>
                </div>
            </td>
        </tr>
    `).join('');
}

function renderPatientsCards() {
    if (appointments.length === 0) {
        patientsCards.innerHTML = '<p style="color: var(--text-secondary); text-align: center; padding: 1rem; font-size: 0.9rem;">Sem pacientes agendados.</p>';
        return;
    }

    // Mostrar apenas os próximos 2 agendamentos
    const upcomingAppointments = appointments
        .sort((a, b) => new Date(a.date + ' ' + a.time) - new Date(b.date + ' ' + b.time))
        .slice(0, 2);

    patientsCards.innerHTML = upcomingAppointments.map(apt => {
        const initials = apt.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
        return `
            <div class="upcoming-item">
                <div class="upcoming-avatar">${initials}</div>
                <div class="upcoming-info">
                    <strong>${apt.name}</strong>
                    <span>${apt.service} • ${apt.time}</span>
                </div>
                <div class="upcoming-status confirmed">✓</div>
            </div>
        `;
    }).join('');
}

function updateAppointmentsCount() {
    const count = appointments.length;
    appointmentsCount.textContent = count;
}

function deleteAppointment(id) {
    if (confirm('Tem certeza que deseja deletar esta consulta?')) {
        appointments = appointments.filter(apt => apt.id !== id);
        saveAppointments();
        loadAppointments();
        addMessageToChat('A consulta foi removida do sistema.', 'bot');
    }
}

function rescheduleAppointment(id) {
    const apt = appointments.find(a => a.id === id);
    if (!apt) return;

    document.getElementById('patientName').value = apt.name;
    document.getElementById('patientPhone').value = apt.phone;
    document.getElementById('serviceType').value = apt.service;

    // Scroll para o formulário
    document.querySelector('.form-section').scrollIntoView({ behavior: 'smooth' });

    // Remover a consulta antiga
    appointments = appointments.filter(a => a.id !== id);
    saveAppointments();

    addMessageToChat(`Careguei os dados de ${apt.name}. Ajuste a data e horário conforme necessário e clique em "Agendar Consulta" para atualizar. 😊`, 'bot');
}

function saveAppointments() {
    localStorage.setItem('appointments', JSON.stringify(appointments));
    localStorage.setItem('appointmentIdCounter', JSON.stringify(appointmentIdCounter));
}

// ==================== Funções Utilitárias ====================
function formatDate(dateString) {
    const date = new Date(dateString + 'T00:00:00');
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const isToday = date.toDateString() === today.toDateString();
    const isTomorrow = date.toDateString() === tomorrow.toDateString();

    if (isToday) {
        return 'Hoje';
    } else if (isTomorrow) {
        return 'Amanhã';
    }

    return date.toLocaleDateString('pt-BR', {
        weekday: 'short',
        year: 'numeric',
        month: 'numeric',
        day: 'numeric'
    });
}

// ==================== Mensagens de Boas-vindas ====================
window.addEventListener('load', () => {
    setTimeout(() => {
        addMessageToChat('👋 Olá! Sou a secretária virtual da DentalIA. Estou aqui para ajudá-lo com agendamentos, dúvidas sobre horários, ou qualquer informação sobre nossos serviços. Como posso ajudá-lo hoje?', 'bot');
    }, 800);
});
