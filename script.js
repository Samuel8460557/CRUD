const apiKey = '48bfae7f';
const searchBtn = document.getElementById('searchBtn');
const movieInput = document.getElementById('movieInput');
const resultContainer = document.getElementById('result');
const loading = document.getElementById('loading');
const errorMessage = document.getElementById('error-message');

async function searchMovie() {
    const movieName = movieInput.value.trim();
    
    if (movieName === "") {
        showError("Por favor, digite o nome de um filme.");
        return;
    }

    // Reset de tela
    resultContainer.classList.add('hidden');
    errorMessage.classList.add('hidden');
    loading.classList.remove('hidden');

    try {
        // Operação READ (GET)
        // URL formatada com Query Params como visto na sua fundamentação
        const response = await fetch(`https://www.omdbapi.com/?t=${movieName}&apikey=${apiKey}`);
        const data = await response.json();

        loading.classList.add('hidden');

        // Validação da Resposta (Regra de Negócio)
        if (data.Response === "True") {
            displayMovie(data);
        } else {
            showError("Filme não encontrado! Verifique a ortografia.");
        }
    } catch (err) {
        loading.classList.add('hidden');
        showError("Erro na conexão com o servidor (Status 500).");
    }
}

function displayMovie(movie) {
    resultContainer.innerHTML = `
        <img src="${movie.Poster !== 'N/A' ? movie.Poster : 'https://via.placeholder.com/150'}" alt="${movie.Title}">
        <div class="movie-info">
            <h2>${movie.Title}</h2>
            <p><strong>Ano:</strong> ${movie.Year}</p>
            <p><strong>Gênero:</strong> ${movie.Genre}</p>
            <p><strong>Diretor:</strong> ${movie.Director}</p>
            <p><strong>Sinopse:</strong> ${movie.Plot}</p>
            <p><strong>Nota:</strong> ⭐ ${movie.imdbRating}</p>
        </div>
    `;
    resultContainer.classList.remove('hidden');
}

function showError(msg) {
    errorMessage.innerText = msg;
    errorMessage.classList.remove('hidden');
}

// Event Listeners
searchBtn.addEventListener('click', searchMovie);
movieInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') searchMovie();
});