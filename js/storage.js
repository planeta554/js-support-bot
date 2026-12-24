const STORAGE_KEY = 'chat_bot_history_v1';

export function saveMessages(messages) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  } catch (error) {
    console.error('Ошибка сохранения в localStorage:', error);
  }
}

export function loadMessages() {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Ошибка чтения из localStorage:', error);
    return [];
  }
}

export function clearStorage() {
  localStorage.removeItem(STORAGE_KEY);
}
