let ans;
let questionNumber=0;
let userScore=0;
let userAnswer={
    answer:""
}


function saveAnswer(answer){
    ans=answer;
    //console.log(`Answer is: ${ans}`);
}
let formEl=document.getElementById("form");
let timer=document.getElementById("timer");
let questionCountDisplay=document.getElementById("noOfQuestions");
let displayErrorMsg=document.getElementById("displayError");


let counter=6;
let count=60;
let unique=setInterval(function(){
    count-=1;
    if(counter===0 && count===0){
        timer.textContent="0:00";
        clearInterval(unique);
        localStorage.setItem("userScore",userScore);
        window.location="../scorepage/scorepage.html";
    }
    let text=(count<10)? `${counter}:0${count}`: `${counter}:${count}`;
    timer.textContent=text;
    if(count===0){
        counter-=1;
        count=60;
    }
    if(counter===1){
        timer.style.color="red";
    }
},1000);
// getting question tag with its id
let que=document.getElementById("questionId");
// getting all input and labels with its ids
//option 1
let input1=document.getElementById("options-1");
let label1=document.getElementById("label-1");
//option 2
let input2=document.getElementById("options-2");
let label2=document.getElementById("label-2");
//options 3
let input3=document.getElementById("options-3");
let label3=document.getElementById("label-3");
// option 4
let input4=document.getElementById("options-4");
let label4=document.getElementById("label-4");




function displayQuestionsAndAnswers(){


    // generating question and options by fetching
    fetch("questions.json")
    .then(response => response.json())
    .then(data=>{
        let randomNumberGenerator=Math.floor(Math.random()*data.length);
        //console.log(`random number genrator is ${randomNumberGenerator}`);
        let {question,options,answer}=data[randomNumberGenerator];
        que.textContent=question;
        input1.value=options[0];
        label1.textContent=options[0];
        input2.value=options[1];
        label2.textContent=options[1];
        input3.value=options[2];
        label3.textContent=options[2];
        input4.value=options[3];
        label4.textContent=options[3];
        //console.log(data[randomNumberGenerator]);
        saveAnswer(answer);
        questionNumber+=1;
    })
}




displayQuestionsAndAnswers();




input1.addEventListener("change",function(event){
    userAnswer.answer=event.target.value;
});


input2.addEventListener("change",function(event){
    userAnswer.answer=event.target.value;
});


input3.addEventListener("change",function(event){
    userAnswer.answer=event.target.value;
});


input4.addEventListener("change",function(event){
    userAnswer.answer=event.target.value;
});


formEl.addEventListener("submit",function(event){
    event.preventDefault();
    if(userAnswer.answer===""){ ///showing error message
        displayErrorMsg.classList.remove("d-none");
        return
    }else{   /// hinding error message
        displayErrorMsg.classList.add("d-none");
    }
    //console.log(`question no is ${questionNumber} and  user submited answer: ${userAnswer.answer}`);
    if(ans===userAnswer.answer){  ///counting the user score
        userScore+=1;
    }
    formEl.reset();  // reseting the options and other way is input3.checked=false;
    if(questionNumber===10){    /// completion of the quiz
        localStorage.setItem("userScore",userScore);
        window.location="../scorepage/scorepage.html";
    }
    (questionNumber<=1)? questionCountDisplay.textContent=`${questionNumber} Question`: questionCountDisplay.textContent=`${questionNumber} Questions`;
    displayQuestionsAndAnswers();  // generating another question and options
    userAnswer.answer="";  /// clearing the previous answer to store present answer
    //console.log(userScore);
})
