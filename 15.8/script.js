function handleFormSubmit(e) {
  e.preventDefault();

  if (!validateForm()) {
    return;
  }

  const title = document.getElementById("title").value;
  const genre = document.getElementById("genre").value;
  const releaseYear = document.getElementById("releaseYear").value;
  const isWatched = document.getElementById("isWatched").checked;

  const film = {
    title,
    genre,
    releaseYear,
    isWatched
  };

  addFilm(film);
  document.getElementById("film-form").reset();
}

function validateForm() {
    let isValid = true;
    
    const title = document.querySelector('#title').value.trim();
    const genre = document.querySelector('#genre').value.trim();
    const releaseYear = document.querySelector('#releaseYear').value.trim();
    
    const titleError = document.querySelector('#title-error');
    const genreError = document.querySelector('#genre-error');
    const releaseYearError = document.querySelector('#releaseYear-error');
    
    titleError.textContent = '';
    genreError.textContent = '';
    releaseYearError.textContent = '';
    
    if (title === '') {
        titleError.textContent = 'Введите название фильма!';
        isValid = false;
    }
    
    if (genre === '') {
        genreError.textContent = 'Введите жанр фильма!';
        isValid = false;
    }
    
    if (releaseYear === '') {
        releaseYearError.textContent = 'Введите год выпуска фильма!';
        isValid = false;
    } else if (releaseYear.length !== 4 || isNaN(releaseYear)) {
        releaseYearError.textContent = 'Год должен состоять из ЧЕТЫРЁХ ЦИФР!';
        isValid = false;
    }
    
    return isValid;
}

async function addFilm(film) {
  await fetch("https://sb-film.skillbox.cc/films", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      email: "katya.62442@gmail.com",
    },
    body: JSON.stringify(film),
  });
  renderTable();
}

async function deleteFilm(id) {
  await fetch(`https://sb-film.skillbox.cc/films/${id}`, {
    method: "DELETE",
    headers: {
      email: "katya.62442@gmail.com",
    },
  });
  renderTable();
}

async function deleteAllFilms() {
  await fetch("https://sb-film.skillbox.cc/films", {
    method: "DELETE",
    headers: {
      email: "katya.62442@gmail.com",
    },
  });
  renderTable();
}


function setupFilterListeners() {
  document.getElementById("filter-title").addEventListener("input", renderTable);
  document.getElementById("filter-genre").addEventListener("input", renderTable);
  document.getElementById("filter-year").addEventListener("input", renderTable);
  document.getElementById("filter-watched").addEventListener("change", renderTable);
}

async function renderTable() {
  const titleFilter = document.getElementById("filter-title").value;
  const genreFilter = document.getElementById("filter-genre").value;
  const yearFilter = document.getElementById("filter-year").value;
  const watchedFilter = document.getElementById("filter-watched").value;
  
  let url = "https://sb-film.skillbox.cc/films?";
  const params = new URLSearchParams();

  if (titleFilter) params.append("title", titleFilter);
  if (genreFilter) params.append("genre", genreFilter);
  if (yearFilter) params.append("releaseYear", yearFilter);

  if (watchedFilter === "watched") {
    params.append("isWatched", "true");
  } else if (watchedFilter === "not-watched") {
    params.append("isWatched", "false");
  }

  url += params.toString();

  const filmsResponse = await fetch(url, {
    headers: {
      email: "katya.62442@gmail.com",
    },
  });
  const films = await filmsResponse.json();

  const filmTableBody = document.getElementById("film-tbody");
  filmTableBody.innerHTML = "";

  films.forEach((film) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${film.title}</td>
      <td>${film.genre}</td>
      <td>${film.releaseYear}</td>
      <td>${film.isWatched ? "Да" : "Нет"}</td>
      <td>
        <button class="delete-film-btn" data-id="${film.id}">Удалить</button>
      </td>
    `;
    filmTableBody.appendChild(row);
  });

  document.querySelectorAll(".delete-film-btn").forEach(button => {
    button.addEventListener("click", (e) => {
      const filmId = e.target.getAttribute("data-id");
      deleteFilm(filmId);
    });
  });
}

document.getElementById("film-form").addEventListener("submit", handleFormSubmit);
document.getElementById("delete-all").addEventListener("click", deleteAllFilms);
setupFilterListeners();
renderTable();
