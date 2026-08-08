const getColor = () => {
    const randomNumber = Math.floor(Math.random()*16777215);
    console.log(randomNumber);
    const randomcode = "#" + randomNumber.toString(16);
    document.body.style.backgroundColor = randomcode;
    document.getElementById("color").innerText= randomcode;
}
document.getElementById("btn").addEventListener
("click", getColor)

getColor();