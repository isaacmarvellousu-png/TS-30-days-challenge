const heading = document.querySelector('h1')

heading.textContent = 'HELLO, TS ACADEMY';
heading.style.color = 'teal'
heading.style.fontFamily = 'Arial';
heading.classList.add('highlight')

const image = document.querySelector('img')

image.src = 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6lM07WKQEFtDDmJxaph9ZBqNIw7WismJjBVBlL-jnDw&s=10';

const list = document.getElementById('list')
const item = document.createElement('li');
list.textContent = 'Learning frontend courses is fun!';
list.append(item)