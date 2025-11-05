# English Dictionary

This project is an **interactive web application** that allows users to search for English words and get **definitions, examples, synonyms, phonetics, and pronunciation audio** using a free public API.  
It’s designed with **Tailwind CSS** for a clean, modern, and fully responsive interface.

---

## Live Demo

You can view the live version of the project here:  
[Live Demo Link](https://shorookkhaled559.github.io/English-Dictionary/)

---

## Features

- **Instant Word Search** — Fetches accurate meanings and details from the API.  
- **Phonetics & Audio Pronunciation** — Displays phonetic text and plays audio when available.  
- **Multiple Meanings** — Organized by part of speech (noun, verb, adjective, etc.).  
- **Definitions & Examples** — Shows detailed definitions with example sentences.  
- **Synonyms Section** — Lists up to 5 related words for quick reference.  
- **Source URLs** — Provides reference links from dictionary sources.  
- **Error Handling** — Friendly messages for not-found words.  
- **Responsive Design** — Works across desktop and mobile screens.  

---

## Technologies Used

- **HTML5** — Structure and layout.  
- **Tailwind CSS** — Styling and responsive design.  
- **JavaScript (ES6)** — Logic for fetching, rendering, and interactivity.  
- **Free Dictionary API** — `https://api.dictionaryapi.dev` (no API key required).

---

## API Used

**Base URL:**

```
https://api.dictionaryapi.dev/api/v2/entries/en/{word}
```

**Example usage (JavaScript):**

```js
let url = `https://api.dictionaryapi.dev/api/v2/entries/en/${word}`;
```

This API returns JSON containing:
- `word`
- `phonetics` (text + audio)
- `meanings` (definitions, examples, synonyms)
- `sourceUrls`

 It’s completely **free** and does **not** require an API key.

---

## Project Structure

```
ENGLISH DICTIONARY/
│
├── css/
│   └── style.css
│
├── img/
│   └── (optional icons or images)
│
├── js/
│   └── script.js
│
└── index.html
```

---

## How It Works

1. User enters a word in the input field and clicks **Search** or presses **Enter**.  
2. The app sends a request to the **Dictionary API** using `fetch()`.  
3. A **loading indicator** appears while fetching data.  
4. When the response arrives the app:
   - Displays the **word**, **phonetic text**, and **audio button** (if available).  
   - Shows all **meanings**, **definitions**, **examples**, and **synonyms**.  
   - Provides the **source links** at the bottom.  
5. If no results are found, an **error message** is shown.

---

## `script.js` — Your actual code

Below is the exact JavaScript used in this project (keeps the UI and behavior you provided):

```js
const wordInput = document.getElementById('wordInput');
const searchBtn = document.getElementById('searchBtn');
const loading = document.getElementById('loading');
const error = document.getElementById('error');
const errorMessage = document.getElementById('errorMessage');
const results = document.getElementById('results');
const audioBtn = document.getElementById('audioBtn');
const audioPlayer = document.getElementById('audioPlayer');
const wordTitle = document.getElementById('wordTitle');
const phonetics = document.getElementById('phonetics');
const meaningsContainer = document.getElementById('meaningsContainer');
const sourceContainer = document.getElementById('sourceContainer');
const sources = document.getElementById('sources');

function hideAll() {
    loading.classList.add('hidden');
    error.classList.add('hidden');
    results.classList.add('hidden');
}

async function searchWord() {
    const word = wordInput.value.trim();
    if (!word) return;
    hideAll();
    loading.classList.remove('hidden');
    try {
        const response = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
        if (!response.ok) throw new Error('Word not found');
        const data = await response.json();
        displayResults(data[0]);
    } catch (err) {
        showError(err.message || 'An error occurred. Please try again.');
    }
}

function displayResults(data) {
    hideAll();
    wordTitle.textContent = data.word;
    if (data.phonetics && data.phonetics.length > 0) {
        const phoneticText = data.phonetics[0].text || '';
        phonetics.textContent = phoneticText ? `/${phoneticText}/` : '';
        const audioUrl = data.phonetics[0].audio;
        if (audioUrl) {
            audioPlayer.src = audioUrl;
            audioBtn.style.display = 'block';
        } else {
            audioBtn.style.display = 'none';
        }
    }
    meaningsContainer.innerHTML = '';
    if (data.meanings && data.meanings.length > 0) {
        data.meanings.forEach((meaning) => {
            const meaningDiv = document.createElement('div');
            meaningDiv.className = 'bg-white rounded-lg shadow-lg p-6 fade-in';
            let html = `<h3 class="text-xl font-semibold text-slate-800 mb-4">
                ${meaning.partOfSpeech}
                <span class="text-slate-400 font-normal ml-2">|</span>
            </h3>`;
            if (meaning.definitions && meaning.definitions.length > 0) {
                html += '<div class="mb-4"><h4 class="text-sm font-semibold text-slate-600 mb-2">Definitions:</h4>';
                meaning.definitions.forEach((def) => {
                    html += `<div class="ml-4 mb-2">
                        <p class="text-slate-700">• ${def.definition}</p>`;
                    if (def.example) {
                        html += `<p class="text-slate-500 italic ml-4 mt-1">"${def.example}"</p>`;
                    }
                    html += '</div>';
                });
                html += '</div>';
            }
            if (meaning.synonyms && meaning.synonyms.length > 0) {
                html += `<p class="text-slate-600"><span class="font-semibold">Synonyms:</span> ${meaning.synonyms.slice(0, 5).join(', ')}</p>`;
            }
            meaningDiv.innerHTML = html;
            meaningsContainer.appendChild(meaningDiv);
        });
    }
    if (data.sourceUrls && data.sourceUrls.length > 0) {
        sources.innerHTML = '';
        data.sourceUrls.forEach((url) => {
            const li = document.createElement('li');
            li.innerHTML = `<a href="${url}" target="_blank" class="text-blue-500 hover:underline">${url}</a>`;
            sources.appendChild(li);
        });
        sourceContainer.classList.remove('hidden');
    }
    results.classList.remove('hidden');
}

function showError(message) {
    hideAll();
    errorMessage.textContent = message;
    error.classList.remove('hidden');
}

audioBtn.addEventListener('click', () => {
    if (audioPlayer.src) audioPlayer.play();
});

searchBtn.addEventListener('click', searchWord);

wordInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') searchWord();
});
```

---

## Example `index.html` (minimal)

```html
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1" />
  <title>English Dictionary</title>
  <link href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.19/dist/tailwind.min.css" rel="stylesheet">
  <link rel="stylesheet" href="css/style.css">
</head>
<body>
  <main class="p-6 max-w-3xl mx-auto">
    <h1 class="text-2xl font-bold mb-4">English Dictionary</h1>
    <div class="mb-4">
      <input id="wordInput" type="text" placeholder="Type a word..." class="w-full p-2 border rounded" />
    </div>
    <div class="mb-4">
      <button id="searchBtn" class="px-4 py-2 bg-blue-500 text-white rounded">Search</button>
    </div>
    <div id="loading" class="hidden">Loading...</div>
    <div id="error" class="hidden"><p id="errorMessage"></p></div>
    <section id="results" class="hidden">
      <h2 id="wordTitle" class="text-xl font-semibold"></h2>
      <p id="phonetics" class="italic"></p>
      <audio id="audioPlayer"></audio>
      <button id="audioBtn" style="display:none">Play</button>
      <div id="meaningsContainer"></div>
      <div id="sourceContainer" class="hidden">
        <h4>Sources</h4>
        <ul id="sources"></ul>
      </div>
    </section>
  </main>
  <script src="js/script.js"></script>
</body>
</html>
```

---

## How to Run Locally

1. Clone or download this repository.  
2. Make sure the files are organized exactly as shown in the **Project Structure**.  
3. Open `index.html` in your browser (no build step required).  
4. Type a word and click **Search** or press Enter.  

---

## Future Improvements

- Add **search history** (localStorage).  
- Add **dark/light mode** toggle.  
- Add **autocomplete suggestions** while typing.  
- Improve accessibility (ARIA attributes, keyboard navigation).  

---

## License

This project is **open-source** and free to use for educational and non-commercial purposes.  
Developed with  by **Shorouk Khaled**.
