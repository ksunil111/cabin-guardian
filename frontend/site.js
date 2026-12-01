(() => {
  const menuButton = document.querySelector('[data-menu-toggle]');
  const mobileMenu = document.getElementById('mobile-menu');
  const setMenu = (open) => {
    if (!menuButton || !mobileMenu) return;
    mobileMenu.hidden = !open;
    menuButton.setAttribute('aria-expanded', String(open));
  };
  menuButton?.addEventListener('click', () => setMenu(mobileMenu.hidden));
  mobileMenu?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));

  const states = [
    { tone: 'ready', explanation: 'Optical signal quality meets local face, eye, and head-pose confidence criteria.' },
    { tone: 'degraded', explanation: 'Partial occlusion, glare, or poor lighting lowers confidence; uncertainty is shown explicitly.' },
    { tone: 'warning', explanation: 'Sustained temporal indicators trigger a proportionate visual and audible priority cue.' },
    { tone: 'degraded', explanation: 'Blocked lens or sensor fault transitions immediately to explicit unavailable status.' }
  ];
  const stateButtons = [...document.querySelectorAll('[data-state-index]')];
  const explanation = document.getElementById('state-explanation');
  const indicator = document.getElementById('state-indicator');
  const selectState = (index) => {
    stateButtons.forEach((button, buttonIndex) => {
      const selected = buttonIndex === index;
      button.setAttribute('aria-pressed', String(selected));
      button.className = `flex w-full items-center justify-between rounded-sm border px-4 py-3.5 text-left transition-colors ${selected ? 'border-guardian-lime/60 bg-studio-elevated text-guardian-surface' : 'border-studio-border bg-transparent text-studio-muted hover:border-studio-muted/50 hover:text-guardian-surface'}`;
    });
    explanation.textContent = states[index].explanation;
    indicator.className = `size-2.5 rounded-full ${states[index].tone === 'ready' ? 'bg-guardian-lime' : states[index].tone === 'warning' ? 'bg-guardian-amber' : 'bg-studio-muted'}`;
  };
  stateButtons.forEach((button, index) => button.addEventListener('click', () => selectState(index)));

  const modalRoot = document.getElementById('guardian-modal-root');
  const isUnlocked = () => sessionStorage.getItem('cabinready-protected') === 'yes';
  const updateResourceLabels = () => {
    if (!isUnlocked()) return;
    document.querySelectorAll('[data-resource-label]').forEach((label) => { label.textContent = label.dataset.unlockedLabel; });
  };
  const closeModal = () => { modalRoot.hidden = true; modalRoot.innerHTML = ''; };
  const openModal = () => {
    const template = document.getElementById(isUnlocked() ? 'guardian-unlocked-template' : 'guardian-locked-template');
    modalRoot.innerHTML = template.innerHTML;
    modalRoot.hidden = false;
    modalRoot.querySelectorAll('[data-modal-close]').forEach((button) => button.addEventListener('click', closeModal));
    const input = modalRoot.querySelector('#guardian-password');
    input?.focus();
    modalRoot.querySelector('form')?.addEventListener('submit', (event) => {
      event.preventDefault();
      modalRoot.querySelector('[aria-live="polite"]')?.remove();
      const value = input.value;
      if (value === 'school123') {
        sessionStorage.setItem('cabinready-protected', 'yes');
        updateResourceLabels();
        openModal();
        return;
      }
      const error = document.createElement('p');
      error.setAttribute('aria-live', 'polite');
      error.className = 'rounded-sm border border-destructive/30 bg-destructive/10 px-3.5 py-2.5 text-sm text-guardian-ink';
      error.textContent = value.trim() ? 'Incorrect password.' : 'Enter the approved password.';
      modalRoot.querySelector('.space-y-2').after(error);
    });
  };
  document.querySelectorAll('[data-resource-open]').forEach((button) => button.addEventListener('click', openModal));
  updateResourceLabels();

  const form = document.getElementById('guardian-reservation-form');
  const showSaved = () => { form?.replaceWith(document.getElementById('guardian-saved-template').content.cloneNode(true)); };
  if (localStorage.getItem('cabin-guardian-reservation')) showSaved();
  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    form.querySelector('[aria-live="polite"]')?.remove();
    const name = document.getElementById('guardian-name').value;
    const email = document.getElementById('guardian-email').value.trim();
    let errorMessage = null;
    if (!email) errorMessage = 'Enter an email address to save your interest.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errorMessage = 'Enter a valid email address.';
    else if (name.trim().length > 120) errorMessage = 'Name must be 120 characters or fewer.';
    if (errorMessage) {
      const error = document.createElement('p');
      error.setAttribute('aria-live', 'polite');
      error.className = 'rounded-sm border border-destructive/45 bg-destructive/15 px-3.5 py-2.5 text-sm text-guardian-surface';
      error.textContent = errorMessage;
      form.querySelector('.grid').after(error);
      return;
    }
    localStorage.setItem('cabin-guardian-reservation', JSON.stringify({ name: name.trim(), email, createdAt: new Date().toISOString() }));
    showSaved();
  });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') { closeModal(); setMenu(false); } });
})();