const inp = document.getElementById('inp');
const list = document.querySelectorAll('li');


inp.addEventListener('input', function(){
    const access = inp.value.toLowerCase();
    list.forEach(function(item){
        const name = item.textContent.toLowerCase();
        const result =  name.includes(access);
        if(result==true){
            item.style.display = "list-item";
        }
        else{
            item.style.display = "none";
        }

        })
    }
    );
