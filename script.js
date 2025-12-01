// let p = fetch("https://jsonfakery.com/movies/paginated")
// p.then((response) => {
//         console.log(response.status)
//         console.log(response.ok)
//         console.log(response.headers)
//         return response.json()
// }).then((value2) => {
//         console.log(value2)
// })



const Api = 'https://jsonfakery.com/movies/paginated';
const moviecont = document.getElementById('movie-container');
const searchInput = document.getElementById('search-input');

async function fetchMovies(query = '') {
  try {
    const res = await fetch(Api);
    const data = await res.json();
    const movies = Array.isArray(data) ? data : data.data;

    const filteredMovies = query
      ? movies.filter(m =>
          (m.original_title || '').toLowerCase().includes(query.toLowerCase())
        )
      : movies;

    displayMovies(filteredMovies);
  } catch (err) {
    // console.error('Failed to fetch movies:', err);
    moviecont.innerHTML = `<p style="color:red;">Failed to load movies.</p>`;
  }
}

function displayMovies(movies) {
  moviecont.innerHTML = '';

  movies.forEach(movie => {
    const title = movie.original_title || 'Untitled';
    const poster = movie.poster_path
    const card = document.createElement('div');
    card.className = 'movie-card';
    card.innerHTML = `
      <img src="${poster}" alt="${title}" />
      <div class="movie-info">
        <h3>${title}</h3>
      </div>
    `;

    card.addEventListener('click', () => {
      localStorage.setItem('selectedMovie', JSON.stringify(movie));
      window.location.href = 'movie.html';
    });

    moviecont.appendChild(card);
  });
}

searchInput.addEventListener('input', e => {
  fetchMovies(e.target.value);
});

document.addEventListener('DOMContentLoaded', () => fetchMovies());
