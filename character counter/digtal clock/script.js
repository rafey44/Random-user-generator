const clock = document.getElementById('clock');
const hours = document.querySelector('.hours');
const minute = document.querySelector('.min');
const second = document.querySelector('.sec');

function updateClock(){
   const now = new Date();
   const hrs = now.getHours();
   hours.textContent = hrs;
   const mint = now.getMinutes();
   minute.textContent = mint;
   const scnd = now.getSeconds();
   second.textContent = scnd;
}
setInterval(updateClock,1000);