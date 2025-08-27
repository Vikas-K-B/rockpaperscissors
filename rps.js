let userscore=0;
let compscore=0;
let userscorepara=document.querySelector("#user-score");
let compscorepara=document.querySelector("#comp-score");
let msg=document.querySelector(".msg");
let choices=document.querySelectorAll(".choice");
const gencomputerchoice=()=>{
    let option=["rock","paper","scissors"]
    let randIdx=Math.floor(Math.random()*3);
    return option[randIdx];
}
let draw=()=>{
    console.log("game was draw");
    msg.innerText=`game draw. play again, ${userchoice} same as ${compchoice}`;
    msg.style.backgroundColor="blue";
}
let showwinner=(userwin,userchoice,compchoice)=>{
if(userwin){
    userscore++;
    userscorepara.innerHTML=userscore;
    console.log("you win");
    msg.innerText=`you win, ${userchoice} beats ${compchoice}`;
    msg.style.backgroundColor="green";
}
else{
    compscore++;
    compscorepara.innerHTML=compscore;

    console.log("you lose");
    msg.innerText=`you lose, ${compchoice} beats ${userchoice}`;
    msg.style.backgroundColor="red";
}
}
const playgame=(userchoice)=>{ 
console.log("user choice:"+userchoice);
const compchoice=gencomputerchoice();
console.log("comp choice",compchoice);
if(userchoice===compchoice){
    draw();
}
else{
    let userwin=true;
    if(userchoice==="rock"){
    userwin=compchoice==="paper"?false:true;
    }
    else if(userchoice==="paper"){
        userwin=compchoice==="scissors"?false:true;
    }
    else{
        userwin=compchoice==="rock"?false:true;
    }
    showwinner(userwin,userchoice,compchoice);
    }
}

choices.forEach((choice) => {
    choice.addEventListener("click",()=>{
        let userchoice=choice.getAttribute("id");
        console.log("choice was clicked "+userchoice);
        playgame(userchoice);

    });
});