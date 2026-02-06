const callbackButton = document.getElementById('fetch-data');
const promiseButton = document.getElementById('fetch-data-promise');
const asyncButton = document.getElementById('fetch-data-async');
const container = document.getElementById('data-container');

callbackButton.addEventListener('click', () => {
  container.textContent = 'Loading...';

  fetchDataWithCallback((err, text) => {
    if (err) {
      container.textContent = `Error: ${err.message ?? err}`;
      return;
    }

    container.textContent = text;
  });
});

promiseButton.addEventListener('click', () => {
  container.textContent = 'Loading...';

  fetchDataWithPromise()
    .then((text) => {
      // jsonplaceholder returns JSON; format it for readability
      try {
        const parsed = JSON.parse(text);
        container.textContent = JSON.stringify(parsed, null, 2);
      } catch {
        container.textContent = text;
      }
    })
    .catch((err) => {
      container.textContent = `Error: ${err.message ?? err}`;
    });
});

asyncButton.addEventListener('click', async () => {
  container.textContent = 'Loading...';

  try {
    await fetchDataAsync();
  } catch (err) {
    container.textContent = `Error: ${err.message ?? err}`;
  }
}); 
