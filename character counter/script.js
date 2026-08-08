const input = document.getElementById('input');
const countText = document.getElementById('count');

 input.addEventListener('input', function(){
   const counter = input.value.length;
   countText.textContent='characters : '+ counter;
   if(counter==81){
    alert('⚠️ Maximum 100 Characters Allowed');
   }
   else if(counter>99){
     input.value = input.value.slice(0, 99);
   }
 })