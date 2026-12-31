const increase = document.getElementById('increasebtn');
const decrease = document.getElementById('decreasebtn');
const reset = document.getElementById('resetbtn');
const countDisplay = document.getElementById('msg');
let count = 0;

increase.addEventListener('click', ()=>{
    count++;
    countDisplay.textContent = count;
});

decrease.addEventListener('click', ()=>{
    count--;
    countDisplay.textContent = count;
});

reset.addEventListener('click', ()=>{
    count = 0;
    countDisplay.textContent = count;
});

const form = document.querySelector("form")
const message = document.getElementById('message');

form.addEventListener('submit', (e)=>{
    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;

if (name === ""|| !email.includes("@")) {
    message.textContent = "Please enter your Name and a valid email!"
    message.classList.add('error')
} else {
    message.textContent = "Hello, " + name +"!";
    message.classList.remove('error')
    message.classList.add('success')
}
})



