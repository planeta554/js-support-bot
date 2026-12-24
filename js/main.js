import { fetchBotReply } from './api.js';
import { saveMessages, loadMessages, clearStorage } from './storage.js';

const chatWindow = document.getElementById('chat-window');
const chatForm = document.getElementById('chat-form');
const messageInput = document.getElementById('message-input');
const sendBtn = document.getElementById('send-btn');
const clearBtn = document.getElementById('clear-btn');
const typingIndicator = document.getElementById('typing-indicator');
const errorBanner = document.getElementById('error-banner');

let messages = loadMessages();
let isBotTyping = false;

function getCurrentTime() {
  return new Date().toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' });
}

function showError(text) {
  errorBanner.textContent = text;
  errorBanner.classList.remove('hidden');
  setTimeout(() => errorBanner.classList.add('hidden'), 4000);
}

function setTypingState(state) {
  isBotTyping = state;
  messageInput.disabled = state;
  sendBtn.disabled = state;
  typingIndicator.classList.toggle('hidden', !state);

  if (!state) {
    messageInput.focus();
  }
}

function renderMessage(msg) {
  const msgDiv = document.createElement('div');
  msgDiv.classList.add('message', msg.sender);

  const textSpan = document.createElement('span');
  textSpan.textContent = msg.text;

  const timeSpan = document.createElement('span');
  timeSpan.className = 'message-time';
  timeSpan.textContent = msg.time;

  msgDiv.append(textSpan, timeSpan);
  chatWindow.appendChild(msgDiv);

  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function initChat() {
  chatWindow.innerHTML = '';
  if (messages.length === 0) {
    addMessage('Здравствуйте! Задайте вопрос по тарифам, графику работы или техническим проблемам.', 'bot', false);
  } else {
    messages.forEach(renderMessage);
  }
}

function addMessage(text, sender, shouldSave = true) {
  const msgObj = { text, sender, time: getCurrentTime() };
  renderMessage(msgObj);

  if (shouldSave) {
    messages.push(msgObj);
    saveMessages(messages);
  }
}

chatForm.addEventListener('submit', async (event) => {
  event.preventDefault();

  if (isBotTyping) return;

  const text = messageInput.value.trim();

  if (!text) {
    showError('Введите текст сообщения перед отправкой.');
    return;
  }
  if (text.length > 300) {
    showError('Сообщение не должно превышать 300 символов.');
    return;
  }

  errorBanner.classList.add('hidden');
  messageInput.value = '';
  addMessage(text, 'user');

  setTypingState(true);

  try {
    const reply = await fetchBotReply(text);
    addMessage(reply, 'bot');
  } catch (error) {
    showError('Не удалось получить ответ от сервера. Проверьте подключение к интернету.');
    console.error(error);
  } finally {
    setTypingState(false);
  }
});

clearBtn.addEventListener('click', () => {
  if (isBotTyping) return;
  messages = [];
  clearStorage();
  initChat();
});

initChat();
