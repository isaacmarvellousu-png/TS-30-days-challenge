const hobbies = ["reading", "watching movie", "coding", "playing video games", "football"];
hobbies.push("music");

for (let i = 1; i <= 12; i++) {
  console.log("5 x " + i + " = " + (5 * i));
}
for (let i = 1; i <= 10; i++) {
 console.log(i);
}

for (const hobby of hobbies) {
 console.log("I enjoy " + hobby);
}

let countdown = 5;
while (countdown > 0) {
 console.log(countdown);
 countdown--;
}