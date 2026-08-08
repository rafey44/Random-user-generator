const upperset = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const lowerset = 'abcdefghijklmnopqrstuvwxyz';
const numberset = '1234567890'
const symbolset = '!@#$%^&*()~_+'

const passbox = document.getElementById("passbox")
const totalchar = document.getElementById("total-char")
const upperInput = document.getElementById("upper")
const lowerInput = document.getElementById("lower")
const numberInput = document.getElementById("numbers")
const symbolInput = document.getElementById("symbol")


const getRandomData = (dataset) =>{
  return dataset[Math.floor(Math.random()*dataset.length)]
}
const generatepasswd = (password = "") =>{
   if(upperInput.checked){
    password += getRandomData(upperset)
   }
   if(lowerInput.checked){
    password += getRandomData(lowerset)
   }
   if(numberInput.checked){
    password += getRandomData(numberset)
   }
   if(symbolInput.checked){
    password += getRandomData(symbolset)
   }
   if(password.length<=totalchar.value){
  return generatepasswd(password)
   }
   passbox.innerText = truncateString(password, totalchar.value);
}
generatepasswd();

document.getElementById("btn").addEventListener("click",
     function(){
        generatepasswd();
    } 
)
function truncateString(str, num){
    if(str.length > num){
    let subStr = str.subString(0, num);
    return subStr;
}
else{
    return str;

}
}