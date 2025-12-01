document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('movie-detail');
  const movieData = localStorage.getItem('selectedMovie');
  if (!movieData) {
    container.innerHTML = '<p style="color:red;">No movies found.</p>';
    return;
  }
  const movie = JSON.parse(movieData);
  const title = movie.original_title || 'Untitled';
  const overview = movie.overview || 'No info';
  const poster = movie.poster_path;
  const cast = Array.isArray(movie.casts) ? movie.casts : [];

  const castHTML = cast.map(c => {
    const name = c.name;
    const character = c.character;
    const profile = c.profile_path;
    return `
      <div class="cast-member">
        <img src="${profile}" alt="${name}" />
        <p>${name}</p>
        <small>${character}</small>
      </div>
    `;
  }).join('');

  container.innerHTML = `
    <div class="movie-main">
      <img src="${poster}" alt="${title}" />
      <div class="movie-info-text">
        <h2>${title}</h2>
        <p>${overview}</p>
      </div>
    </div>
    <div class="cast-footer">
      <h3>Cast</h3>
      <div class="cast-list">${castHTML}</div>
    </div>
  `;
});