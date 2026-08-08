const body = document.querySelector('body');
const btn = document.getElementById('btn');

btn.addEventListener('click', function(){
   const changeText= body.classList.toggle('dark');
   if(changeText==false){
    btn.textContent=('Light Mode')
   }
   else{
    btn.textContent=('Dark Mode')
   }
});


