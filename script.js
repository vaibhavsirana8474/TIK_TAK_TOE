let button = document.querySelectorAll(".box");
let reset = document.querySelector(".reset");
let winbutt = document.querySelector(".winbutt");
let winner = document.querySelector(".winner");

let turn = true;

let winpatterns=[
    [0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]
];

button.forEach((box) => {
    box.addEventListener("click",()=> {
        if(turn==true){
            box.innerText="O";
            turn=false;
        } else{
            box.innerText="X"
            turn=true;
        }
        box.disabled="true";
        checkWinner();
    });
});

const checkWinner=() => {
    for(let pattern of winpatterns){
        let val1= button[pattern[0]].innerText;
        let val2= button[pattern[1]].innerText;
        let val3= button[pattern[2]].innerText;

        if(val1 != "" && val2 != "" && val3 != ""){
            if(val1===val2 && val2===val3){
                showWinner(val1);
            }
        }
    }
};

const showWinner = (win) => {
    winbutt.innerText = `Winner is ${win}`;
    winner.classList.remove("hide");
    disablebox();
};


const enableBoxes = () => {
    for(let box of button){
        box.disabled=false;
        box.innerText="";

    }
};

const disablebox = () => {
    for(let box of button){
        box.disabled=true;
    }
};

const resetgame = () => {
    turn=true;
    enableBoxes();
    winner.classList.add("hide");
};
reset.addEventListener("click",resetgame);