const tickets = [...document.querySelectorAll('#strip a')];
const invitation = document.getElementById('invitation');
const fresh = document.querySelector('button');
const announce = document.querySelector('[role="status"]');

for (const [index, ticket] of tickets.entries()) {
  ticket.addEventListener('click', event => {
    if (event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
    // Let the native download start before taking the link out of the tab order.
    setTimeout(() => {
      ticket.classList.add('taken');
      invitation.hidden = true;
      const left = tickets.filter(link => !link.classList.contains('taken'));
      fresh.hidden = left.length > 0;
      announce.textContent = left.length
        ? left.length + (left.length === 1 ? ' ticket left.' : ' tickets left.')
        : 'All five tickets taken. A fresh strip is available.';
      if (event.detail === 0) {
        const next = left.find(link => tickets.indexOf(link) > index);
        (next || left[0] || fresh).focus();
      }
    }, 0);
  });
}

fresh.addEventListener('click', event => {
  for (const ticket of tickets) ticket.classList.remove('taken');
  fresh.hidden = true;
  invitation.hidden = false;
  announce.textContent = 'Five tickets.';
  if (event.detail === 0) tickets[0].focus();
});
