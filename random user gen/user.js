const content= document.getElementById('content');
const info= document.getElementById('info');
const avatar =  document.getElementById('avatar');
const name = document.getElementById('name');
const email = document.getElementById('email');
const userLocation = document.getElementById('location');
const phone = document.getElementById('phone');
const dob = document.getElementById('dob');
const title = document.getElementById('title')

let user;
avatar.addEventListener('click',getData);

async function getData(){
    const response = await fetch("https://randomuser.me/api/");
    const data = await response.json();
    user = data.results[0];
    console.log(user);
    console.log(user.picture);
    avatar.src = user.picture.medium;
    console.log(user.name.first);
    info.textContent = user.name.first;
    console.log(user.email);
    console.log(user.location.city);
    console.log(user.phone);
    console.log(user.dob);
};
getData();
name.addEventListener('mouseenter',function(){
    title.textContent="Hi, My name is";
    info.textContent=user.name.first;

})
email.addEventListener('mouseenter',function(){
    title.textContent="My Email is";
    info.textContent=user.email;

})
userLocation.addEventListener('mouseenter',function(){
    title.textContent="My Address is";
    info.textContent=user.location.country;

})
phone.addEventListener('mouseenter',function(){
    title.textContent="My Phone number is";
    info.textContent=user.phone;

})
dob.addEventListener('mouseenter',function(){
    const birthDate=new Date(user.dob.date);
    title.textContent="My Birthday is";
    info.textContent=birthDate.toLocaleDateString();

})

