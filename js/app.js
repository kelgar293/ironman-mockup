const claimButton = document.querySelector('#claim');
const claimDialog = document.querySelector('#claim-dialog');
const claimStatus = document.querySelector('#claim-status');

claimButton.addEventListener('click', () => {
  claimDialog.returnValue = '';
  claimDialog.showModal();
});

claimDialog.addEventListener('close', () => {
  if (claimDialog.returnValue !== 'confirm') return;

  claimButton.textContent = 'Entry Claimed (Demo)';
  claimButton.disabled = true;
  claimStatus.textContent = 'Claim simulated. No race registration was created.';
  claimStatus.tabIndex = -1;
  claimStatus.focus();
});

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
