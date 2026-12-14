const navbar = document.querySelector('nav');
function updateNav() {
  navbar.classList.toggle('scrolled', window.scrollY > 45);
}
updateNav();
window.addEventListener('scroll', updateNav, { passive: true });

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reducedMotion && 'IntersectionObserver' in window) {
  const reveal = new IntersectionObserver(
    (entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        reveal.unobserve(target);
        target.animate(
          [
            { opacity: 0, transform: 'translateY(18px)' },
            { opacity: 1, transform: 'translateY(0)' },
          ],
          { duration: 540, easing: 'ease-out' },
        );
      }
    },
    { rootMargin: '0px 0px 25px' },
  );
  document
    .querySelectorAll(
      'section h2,.problem-card,.benefit-card,.radar-signal-card,.testi-card,.steps .step,.price-card,.why-card,.proof-quote',
    )
    .forEach((item) => reveal.observe(item));
}

for (const mount of document.querySelectorAll('[id^="hotmart-sales-funnel"]')) {
  if (mount.querySelector('iframe') || window.checkoutElements) continue;
  const warning = document.createElement('p');
  warning.className = 'checkout-error';
  warning.textContent = 'No se pudo cargar la oferta de Hotmart. ';
  const retry = document.createElement('a');
  retry.href = location.href;
  retry.textContent = 'Volver a intentar';
  retry.addEventListener('click', (event) => {
    event.preventDefault();
    location.reload();
  });
  warning.appendChild(retry);
  mount.after(warning);
}

const details = {
  Privacidad:
    'Evita incluir nombres, teléfonos o datos íntimos. El bot usa un servicio de IA y guarda el historial para dar contexto a las respuestas. Escribe /limpiar en Telegram para borrar el historial del bot.',
  Términos:
    'El Decoder ofrece sugerencias de comunicación que pueden contener errores. Tú decides qué enviar. Antes de aceptar la suscripción, revisa el importe, la frecuencia de renovación y la garantía en la oferta de Hotmart.',
  Contacto:
    'Para recibir ayuda con la compra o el acceso, busca el contacto de soporte en el correo de confirmación de Hotmart. Para ver las instrucciones del bot, abre @DecoderTuExBot en Telegram y escribe /ayuda.',
};
const info = document.createElement('dialog');
info.setAttribute('aria-labelledby', 'info-title');
info.innerHTML = '<h2 id="info-title"></h2><p></p><form method="dialog"><button>Cerrar</button></form>';
document.body.append(info);
document.querySelectorAll('.footer-links button').forEach((btn) => {
  btn.addEventListener('click', () => {
    info.querySelector('h2').textContent = btn.textContent;
    info.querySelector('p').textContent = details[btn.textContent];
    info.showModal();
  });
});
