// Edite estes dois valores com o número de WhatsApp real e a mensagem inicial desejada.
const WHATSAPP_NUMBER = "5500000000000"; // formato: 55 + DDD + número, apenas dígitos
const WHATSAPP_MESSAGE = "Olá! Vi a página e quero agendar uma consulta.";

document.addEventListener("DOMContentLoaded", () => {
  const link = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`;
  document.querySelectorAll(".whatsapp-cta").forEach((el) => {
    el.setAttribute("href", link);
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
