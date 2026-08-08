const input = document.getElementById("input")
const list = document.getElementById('list')
const container=document.querySelector('.container')

function addTask(){
    if(input.value===""){
        alert("please type something");
    }
    else{
        const li= document.createElement('li');
        li.innerHTML=input.value;
        container.appendChild(li);

        const span = document.createElement('span');
        span.textContent="×"
        li.appendChild(span);
    }
    input.value ="";
}
container.addEventListener('click', function(e){
    if(e.target.tagName===('LI')){
     e.target.classList.toggle('checked')
    }
    else if(e.target.tagName===('SPAN')){
        e.target.parentElement.remove();
    }
})
function remove(){

}
   


