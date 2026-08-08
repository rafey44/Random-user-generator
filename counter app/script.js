let cont = document.getElementById('count');
const button = document.querySelector('.btn');;
let inc = document.getElementById('inc')
let dec = document.getElementById('dec');

let count=0;
        inc.addEventListener('click', incre);
        function incre(){
            count=count+1;
            cont.textContent=count;
        }
        res.addEventListener('click', rest);
        function rest(){
            count=0;
            cont.textContent=count;
        }
        dec.addEventListener('click', decre);
        function decre(){
            count=count-1;
            cont.textContent=count;
        }
       
