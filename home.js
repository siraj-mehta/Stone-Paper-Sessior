let userscore = 0;
let compscore = 0;

const choices = document.querySelectorAll(".choice");
const user = document.querySelector("#your");
const message = document.querySelector("#move");
const computermsg = document.querySelector("#computer");



const drawgame = () => {
    console.log("game was draw");
    message.innerText = "game was draw play again";
    message.style.backgroundColor = "#081b31"
};
const showwinner = (userwin)=>{
    if(userwin){
        userscore++;
        user.innerText = userscore;
        console.log("you win");
        message.innerText = "you win";
        message.style.backgroundColor = "green";
    }else{
        compscore++;
        computermsg.innerText = compscore;
        console.log("you lose");
        message.innerText = "you lose";
        message.style.backgroundColor = "red"
    }

}

const gencompchoice = ()=>{
    const option = ["rock ","paper","scissor"];
    randidx = Math.floor(Math.random()*3);
    return option[randidx];
};
const playgame = (userchoice) =>{
    console.log("user choice =",userchoice);
    const compchoice = gencompchoice();
    console.log("comp choice =",compchoice);

    if(userchoice === compchoice){
        drawgame();
    }else{
        let userwin = true;
        if(userchoice === "rock"){
            userwin = compchoice ==="paper" ? false : true;
        }else if(userchoice ==="paper"){
            userwin = compchoice === "scissor" ? false : true; 
        }else{
            userwin = compchoice === "rock" ? false : true;
        }
        showwinner(userwin);
    }

};

choices.forEach((choice) => {
    choice.addEventListener("click",()=>{
        const userchoice = choice.getAttribute("id");
        playgame(userchoice);
    });

});


