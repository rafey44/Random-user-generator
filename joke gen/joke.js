const url = "https://v2.jokeapi.dev/joke/Any?type=single";

const jokeBox = document.getElementById('joke');
const btn = document.getElementById('btn');

async function getJoke(){
   const response = await fetch(url);
   const data = await response.json();
   console.log(data);
   jokeBox.textContent=data.joke;
}
getJoke();
btn.addEventListener('click', getJoke);