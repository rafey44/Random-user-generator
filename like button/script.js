const btn = document.getElementById("btn");
const counText = document.getElementById('count')
let liked = false;
let count = 0;
btn.addEventListener('click', red)
function red(){
    if(liked==false){
        btn.textContent=('❤️');
        count=count+1;
        counText.textContent = count + ' Likes';
        liked=true;
    }
    else{
        btn.textContent=('🤍');
        count=count-1;
        counText.textContent = count + ' Likes';
        liked=false;
    }
}