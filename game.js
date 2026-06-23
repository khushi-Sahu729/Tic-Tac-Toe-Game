let boxes=document.querySelectorAll(".box");
let resetBtn=document.querySelector("#reset-game");
let newGameBtn=document.querySelector("#new-btn");
let msgContainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");

let turnO=true; //playerX,PlayerO

const winpattern=[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,4,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];

const resetGame=()=>{
    turnO=true;
    enableBoxes();
    msgContainer.classList.add("hide");
}

boxes.forEach((box)=>{
    box.addEventListener("click",()=>{
        console.log("box was clicked");
        if(turnO){
            box.innerText="O";
            turnO=false;
        }
        else{
            box.innerText="X";
            turnO=true;
        }
        box.disabled=true;

        checkwinner();
    });
});

const disableBoxes=()=>{
    for(let box of boxes){
        box.disabled=true;

    }
};

const enableBoxes=()=>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
        
    }
};

const showwinner=(winner)=>{
    msg.innerText='CONGRATULATION THE WINNER IS ${winner}';
    msgContainer.classList.remove("hide");
    disableBoxes();
};

const checkwinner=()=>{
    for (let pattern of winpattern){
        // console.log(pattern[0],pattern[1],pattern[2]);
        // console.log(boxes[pattern[0]].innerText,boxes[pattern[1]].innerText,boxes[pattern[2]].innerText);
        let pas1val=boxes[pattern[0]].innerText;
        let pas2val=boxes[pattern[1]].innerText;
        let pas3val=boxes[pattern[2]].innerText;

        if(pas1val!="" && pas2val!="" && pas3val!="" ){
            if(pas1val === pas2val && pas2val=== pas3val ){
                console.log("winner",pas1val);
                showwinner(pas1val);
            }
        }
    }
};

newGameBtn.addEventListener("click",resetGame);
resetBtn.addEventListener("click",resetGame);

