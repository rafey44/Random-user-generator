const btn= document.querySelector(".btn");
const inp =document.querySelector(".inp");
const content =document.querySelector(".content");
const box =document.querySelector(".box");

btn.addEventListener('click', function(){
    if(inp.value==""){
        alert("Type Something");
    }
    else{
    const li=document.createElement('li');
    content.appendChild(li);
    console.log(inp.value);
    li.textContent=inp.value;

    const span=document.createElement('span');
    span.textContent="×";
    li.appendChild(span);
    }
    inp.value="";
    box.classList.add("expanded");
});
content.addEventListener('click',function(e){
    if(e.target.tagName===('SPAN')){
    e.target.parentElement.remove();
    }
});
function remove(){

}