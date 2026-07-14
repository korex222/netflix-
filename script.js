const search = document.getElementById("search");

const movies = document.querySelectorAll(".movie-row img");

search.addEventListener("keyup", function () {
  let value = search.value.toLowerCase();

  movies.forEach(function (movie) {
    let name = movie.alt.toLowerCase();

    if (name.includes(value)) {
      movie.style.display = "block";
    } else {
      movie.style.display = "none";
    }
  });
});
