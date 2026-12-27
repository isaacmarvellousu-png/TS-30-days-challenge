const age = Number(prompt("Please Enter Your Age"));

if (age >= 18) {
    alert("You Can Vote")
} else {
    alert("You Are To Young To Vote")
}

const score = Number(prompt("Please Enter A Score"));

if (score >= 70) {
    console.log("Grade A");
    alert("Grade A")
} else if(score >= 60){
    console.log("Grade B");
    alert("Grade B");
} else{
    console.log("Keep Practicing");
    alert("Grade C");
}