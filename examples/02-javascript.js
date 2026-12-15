for (const tabs of document.querySelectorAll('.tabs')) {
  const buttons = [...tabs.querySelectorAll('[role="tab"]')];

  function select(next, focus = true) {
    for (const button of buttons) {
      const active = button === next;
      button.setAttribute('aria-selected', String(active));
      button.tabIndex = active ? 0 : -1;
      document.getElementById(button.getAttribute('aria-controls')).hidden = !active;
    }
    if (focus) next.focus();
  }

  tabs.addEventListener('click', (event) => {
    const button = event.target.closest('[role="tab"]');
    if (button) select(button);
  });

  tabs.addEventListener('keydown', (event) => {
    const current = buttons.indexOf(event.target);
    if (current === -1) return;

    const last = buttons.length - 1;
    const next = {
      ArrowRight: current === last ? 0 : current + 1,
      ArrowLeft: current === 0 ? last : current - 1,
      Home: 0,
      End: last,
    }[event.key];

    if (next === undefined) return;
    event.preventDefault();
    select(buttons[next]);
  });

  // a link such as /product/#delivery opens the needed tab
  const fromUrl = buttons.find((b) => '#' + b.getAttribute('aria-controls') === location.hash);
  if (fromUrl) select(fromUrl, false);
}
