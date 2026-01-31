const btnEl = document.getElementById("btn");


const apiURL = "https://api.quotable.io/random";
async function getQoute() {
    const response = await fetch(apiURL);
    const data = await response.json();
    console.log(data);

}

btnEl.addEventListener("click", getQoute);