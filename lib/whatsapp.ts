const WHATSAPP_NUMBER = '5521968009190'; // 55 + DDD 21 + 968009190
const WHATSAPP_MESSAGE = 'Olá! Vi a página e quero agendar uma consulta.';

export function whatsappHref(message?: string): string {
  const text = message ?? WHATSAPP_MESSAGE;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
