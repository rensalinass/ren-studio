const panel = document.querySelector('.contact-panel');
const form = document.querySelector('#contact-form');
const note = document.querySelector('#contact-note');
const action = document.querySelector('#contact-action');
const status = document.querySelector('#contact-status');
const nameField = form.elements.namedItem('nombre');
const messageField = form.elements.namedItem('mensaje');
const emailLink = document.querySelector('#contact-email')?.getAttribute('href') ?? '';
const recipient = emailLink.startsWith('mailto:') ? emailLink.slice(7).trim() : '';
const hasRecipient = /^[a-z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)+$/i.test(recipient);

if (!hasRecipient) {
  note.textContent = 'El correo aún está por confirmar. Puedes preparar un mensaje y guardar una copia.';
  action.textContent = 'Descargar mensaje';
}

for (const field of [nameField, messageField]) {
  field.addEventListener('input', () => {
    field.setCustomValidity('');
    status.textContent = '';
  });
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = nameField.value.trim();
  const message = messageField.value.trim();
  nameField.setCustomValidity(name ? '' : 'Escribe tu nombre.');
  messageField.setCustomValidity(message ? '' : 'Escribe un mensaje.');
  if (!form.reportValidity()) return;

  const subject = 'Consulta para Ren Studio';
  const body = ['Hola, Renata:', '', message, '', name].join('\r\n');

  if (hasRecipient) {
    const address = encodeURIComponent(recipient).replace('%40', '@');
    window.location.href = `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    status.textContent = 'Revisa tu aplicación de correo para continuar.';
    return;
  }

  const file = new Blob([subject, '\r\n\r\n', body, '\r\n'], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'mensaje-ren-studio.txt';
  document.body.append(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  status.textContent = 'La descarga se ha iniciado.';
});

panel.hidden = false;
