const demoLogs = document.querySelector('#demo-logs');

demoLogs.addEventListener('click', () => {
  const stats = [
    { stat: 'Weight', value: Number(document.querySelector('.weight').textContent), unit: 'lbs' },
    { stat: 'Happiness', value: Number(document.querySelector('.happiness').textContent), unit: 'points' }
  ];

  console.group('Pokepal care report');
  console.info('CARE-101 Pet stats loaded');
  console.warn('CARE-202 Practice warning: check the training schedule');
  console.error('CARE-303 Practice error: the sample care report could not be saved');
  console.table(stats);
  console.log('%cPrimeape is ready!', 'background: #fde68a; color: #54280c; font-weight: bold; padding: 4px 8px');
  console.groupEnd();
});

document.querySelector('#demo-404').addEventListener('click', () => {
  fetch('images/devtools-missing-primeape.png', { cache: 'no-store' });
});

document.querySelector('#demo-error').addEventListener('click', () => {
  const missingPet = undefined;
  console.log(missingPet.name);
});

document.querySelector('#demo-slow').addEventListener('click', () => {
  // Intentionally block the main thread once so Chrome can report the slow click.
  const stopAt = performance.now() + 350;
  while (performance.now() < stopAt) {
    // Wait until the demonstration interval ends.
  }
});

document.querySelector('#preview-happiness').addEventListener('click', () => {
  const bonusInput = document.querySelector('#bonus');
  const result = document.querySelector('#preview-result');
  const currentHappiness = Number(document.querySelector('.happiness').textContent);
  const bonusText = bonusInput.value;
  const bonus = bonusInput.valueAsNumber;

  if (!Number.isFinite(bonus) || !bonusInput.validity.valid) {
    result.textContent = 'Enter a whole number from 0 to 100.';
    return;
  }

  const replayBug = document.querySelector('#replay-bug').checked;
  // Keep the original line available for the breakpoint exercise.
  const preview = replayBug ? currentHappiness + bonusText : Math.min(100, currentHappiness + bonus);
  result.textContent = 'Preview happiness: ' + preview + ' / 100';
});
