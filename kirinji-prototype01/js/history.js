(() => {
  const sections = Array.from(document.querySelectorAll('.mm-year-section'));
  const digits = document.querySelectorAll('#year-display .mm-digit');
  const stepPills = Array.from(document.querySelectorAll('.mm-history-pill'));

  if (!sections.length || !digits.length) return;

  let currentYear = '1996';

  function syncActivePill(sectionEl) {
    const activeIdx = sections.indexOf(sectionEl);
    stepPills.forEach((pill, idx) => {
      pill.classList.toggle('is-active', idx === activeIdx);
    });
  }

  stepPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      const idx = Number(pill.dataset.stepIndex);
      const targetSection = sections[idx];
      if (targetSection) {
        targetSection.scrollIntoView({ behavior: 'smooth', block: 'center' });
        syncActivePill(targetSection);
      }
    });
  });

  function updateYearDisplay(newYear) {
    if (newYear === currentYear) return;

    const newDigits = String(newYear).padStart(4, '0').split('');

    digits.forEach((digitEl, index) => {
      if (digitEl.textContent !== newDigits[index]) {
        digitEl.classList.add('is-changing');
        setTimeout(() => {
          digitEl.textContent = newDigits[index];
          digitEl.classList.remove('is-changing');
        }, 180);
      }
    });

    currentYear = newYear;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          sections.forEach((s) => s.classList.remove('is-active'));
          entry.target.classList.add('is-active');

          updateYearDisplay(entry.target.dataset.year);
          syncActivePill(entry.target);
        }
      });
    },
    { threshold: 0.45 }
  );

  sections.forEach((section) => observer.observe(section));
})();