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
