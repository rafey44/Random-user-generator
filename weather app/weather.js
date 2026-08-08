
const inp = document.getElementById('inp');
const btn = document.getElementById('btn');
const info = document.getElementById('info');
const emoji = document.getElementById('emoji');
const mainBox = document.querySelector('.mainBox');


let input;
inp.addEventListener('input', function(){
   input = inp.value;
})

btn.addEventListener('click',getdata);

async function getdata(){
   try{
const url = `http://api.weatherapi.com/v1/current.json?key=e77c451402f14504b9d54740261607&q=${input}&aqi=yes`;    
const response=await fetch(url);
const data=await response.json();
console.log(data.current.condition.icon);
console.log(data.current.condition.text);
console.log(data.current.humidity);
console.log(data.current.feelslike_c);
console.log(data.current.wind_kph);
console.log(data.location.name);
emoji.src=data.current.condition.icon
info.textContent=data.current.condition.text+"\nHumidity:"+data.current.humidity +" \nTemperature: "+data.current.feelslike_c+" \nWind speed: "+data.current.wind_kph;
mainBox.classList.add("expanded");
}
catch(error){
   console.log("Sorry, Something went wrong");
   console.log(error);
}
}


