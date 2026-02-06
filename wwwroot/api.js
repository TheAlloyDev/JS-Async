// Shared API helpers (browser)
// Exposes functions on window for simple script loading (no bundler needed).

/**
 * Fetches /api/hello and returns the text via a Node-style callback.
 * @param {(err: Error|null, data?: string) => void} callback
 */
function fetchDataWithCallback(callback) {
    const xhr = new XMLHttpRequest();
    xhr.open('get', 'https://jsonplaceholder.typicode.com/users', true);
    xhr.onload = function () {
        if (xhr.status === 200) {
            callback(null, xhr.responseText);
        } else {
            callback(new Error('Error fetching data'));
        }
    };
    xhr.onerror = function () {
        callback(new Error('Network error'));
    };
    xhr.send();
}

/**
 * Manage Async with Promises
 * Fetches /api/hello and returns a Promise that resolves with the text.
 */
function fetchDataWithPromise() {
    return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open('get', 'https://jsonplaceholder.typicode.com/users', true);
        xhr.onload = function () {
            if (xhr.status === 200) {
                resolve(xhr.responseText);
            } else {
                reject(new Error('Error fetching data'));
            }
        };
        xhr.onerror = function () {
            reject(new Error('Network error'));
        };
        xhr.send();
    });
}

// Use async/await for cleaner code (exercise-style: fetch + DOM render)
async function fetchDataAsync() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        const data = await response.json();
        if (!response.ok) {
            throw new Error(`Status: ${response.status}`);
        }

        const container = document.getElementById('data-container');
        container.innerHTML = data
            .map(user => `<p>${user.name} - ${user.email}</p>`)
            .join('');

        return data;
    } catch (error) {
        console.error('Error fetching data:', error);
        throw error;
    }
}

window.fetchDataWithCallback = fetchDataWithCallback;
window.fetchDataWithPromise = fetchDataWithPromise;
window.fetchDataAsync = fetchDataAsync;