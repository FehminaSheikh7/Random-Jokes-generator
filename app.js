
const btn = document.getElementById("btn");
const jokeDiv = document.getElementById("joke");

const localJokes = [
  "Why don’t programmers like nature? Too many bugs.",
  "Why do Java developers wear glasses? Because they don’t see sharp.",
  "Why was the computer cold? It forgot to close Windows.",
  "Why don’t skeletons fight each other? They don’t have the guts."
];

function randomLocalJoke() {
  return localJokes[Math.floor(Math.random() * localJokes.length)];
}

btn.addEventListener("click", function () {
  jokeDiv.textContent = "Loading...";

  fetch("https://official-joke-api.appspot.com/random_joke")
    .then(response => response.json())
    .then(data => {
      jokeDiv.textContent = data.setup + " — " + data.punchline;
    })
    .catch(() => {
      jokeDiv.textContent = randomLocalJoke();
    });
});

