const loadButton = document.querySelector('#load-data');
const dataOutput = document.querySelector('#data-output');

loadButton.addEventListener('click', async () => {
  try {
    const response = await fetch('data.json');
    if (!response.ok) {
      throw new Error('Could not load data.json');
    }
    const data = await response.json();
    dataOutput.textContent = data.message;
  } catch {
    dataOutput.textContent = 'Sorry, the data could not be loaded.';
  }
});
