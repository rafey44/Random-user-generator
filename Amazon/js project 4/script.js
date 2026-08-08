const questions = [{
    'que' : "which of the following is a Markup language?",
    'a': "HTML",
    'b':"CSS",
    'c': "JavaScript",
    'd': "PHP",
    'correct answer':'a',
},
{
    'que' : "What year was JavaScript launched?",
    'a' : '1996',
    'b' : '1995',
    'c' : '1994',
    'd' : '1993',
    'correct answer': 'b'
},
{
    'que' : "What does CSS stands for?",
    'a' : 'cascading Style Sheet',
    'b' : 'HyperText Markup Language',
    'c' : 'Jason Object Notation',
    'd' : 'None of the Above',
    'correct answer': 'a'
}

]
let index =0;
const optInput = document.querySelectorAll('.option')
const qu = document.getElementById('qu')
const loadQuestion =()=> {
   const data = questions[index];
   console.log(data);
   qu.innerText =` ${index+1}) ${data.que}`;
   optInput[0].nextElementSibling.innerText=data.a;
   optInput[1].nextElementSibling.innerText=data.b;
   optInput[2].nextElementSibling.innerText=data.c;
   optInput[3].nextElementSibling.innerText=data.d;
}
loadQuestion();

const submitQ = ()=>{
    
}