// Keep addresses out of the initial markup. This deters basic harvesters only.
(() => {
  const inboxes = ['enquiry', 'help', 'bugs', 'legal'];
  for (const link of document.querySelectorAll('[data-inbox]')) {
    link.addEventListener('click', event => {
      event.preventDefault();
      const address = [inboxes[link.dataset.inbox], 'knivier.com'].join('@');
      link.href = 'mailto:' + address;
      link.textContent = address;
      link.removeAttribute('data-inbox');
      link.removeAttribute('title');
    }, {once:true});
  }
})();
