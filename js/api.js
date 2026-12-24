const FAQ_RESPONSES = [
  { keywords: ['привет', 'здравствуй', 'добрый'], reply: 'Здравствуйте! Чем я могу помочь по работе сервиса?' },
  { keywords: ['цена', 'стоимость', 'тариф'], reply: 'Базовый тариф бесплатный, Pro-подписка стоит 990 ₽/мес.' },
  { keywords: ['ошибка', 'не работает', 'баг'], reply: 'Попробуйте очистить кэш браузера или перезагрузить страницу. Если не поможет — опишите ошибку подробнее.' },
  { keywords: ['график', 'время', 'работаете'], reply: 'Я отвечаю круглосуточно 24/7, а живые операторы на связи с 09:00 до 21:00 по МСК.' }
];

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchBotReply(userText) {
  await delay(1200);

  const normalized = userText.toLowerCase();
  const matched = FAQ_RESPONSES.find((item) =>
    item.keywords.some((word) => normalized.includes(word))
  );

  if (matched) {
    return matched.reply;
  }

  const randomId = Math.floor(Math.random() * 30) + 1;
    const response = await fetch('https://dummyjson.com' + '/quotes/' + randomId);


  if (!response.ok) {
    throw new Error(`Ошибка сервера: ${response.status}`);
  }

  const data = await response.json();
  return `Я пока учусь отвечать на такие вопросы, но вот полезная мысль от нашего API: «${data.quote}» — ${data.author}`;
}
