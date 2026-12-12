const headerDisclosures = [...document.querySelectorAll('.bar details')];
headerDisclosures.forEach(disclosure => {
  disclosure.addEventListener('toggle', () => {
    if (!disclosure.open) return;
    headerDisclosures.filter(other => other !== disclosure).forEach(other => {
      other.open = false;
    });
  });
  disclosure.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => { disclosure.open = false; });
  });
});
