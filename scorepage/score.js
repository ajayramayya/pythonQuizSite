let score=localStorage.getItem("userScore");
let num=(parseInt(score))*4.5;  //calculating the width of green bg (10*4.5=45)


let displayScore=document.getElementById("displayScore");
displayScore.textContent=score;


let showColor=document.getElementById("displayColor");
showColor.style.backgroundColor="green";
showColor.style.width=`${num}vw`;
// console.log(score);
// console.log(num);
localStorage.removeItem("userScore");


function goBack(){
    window.location="../index.html";
}
