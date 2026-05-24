let btn = document.querySelectorAll(".boxes"); // console.log(btn);
let container = document.querySelector(".container");
let mesg = document.querySelector(".mesg");
let resetbtn = document.querySelector(".rst");
let menu_container = document.querySelector(".menu-container");
let winner = document.querySelector(".winner");
let newgame = document.querySelector(".newgame");
let winningpatterns = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [0, 3, 6], [1, 4, 7], [2, 5, 8], [0, 4, 8], [2, 4, 6]];

let a = 0; //For draw scenario ;

let turn = true;
// X = "Player1";
// O = "Player2";

const enablebutton = (button) => {
    button.disabled = false;
}

const disablebutton = (button) => {
    button.disabled = true;
}

const enableAllButtons = () => {
    btn.forEach((button) => {
        button.innerText = "";
        enablebutton(button);
        button.classList.remove("boxes2");
        button.classList.remove("boxes3");
    })

    mesg.innerText = "Player1's Turn";
    mesg.style.backgroundColor = "#FF2E63";
    mesg.style.color = "rgb(0, 0, 0)";
    turn = true;
    mesg.style.boxShadow = "none";
}

const disableAllButtons = () => {
    btn.forEach((button) => {
        button.disabled = true;
    })
}

const OriginalBtnColor = () => {
    btn.forEach((button) => {
        button.style.backgroundColor = "#1B263B";
    })
}

const newbutton = () => {
    newgame.addEventListener("click", () => {
        menu_container.classList.add("hidden");
        enableAllButtons();
        OriginalBtnColor();
        a = 0;
    })
}

const resetbutton = () => {
    resetbtn.addEventListener("click", () => {
        menu_container.classList.add("hidden");
        enableAllButtons();
        OriginalBtnColor();
        a = 0;
    })
}


btn.forEach((button) => {
    button.addEventListener("click", () => {
        // console.log(btn);
        // console.log(button);
        console.log("you clicked the button");

        if (turn) {
            button.classList.add("boxes2");
            button.innerText = "X";
            mesg.style.backgroundColor = "#05c283ff";
            mesg.style.color = "#000000ff";
            mesg.innerText = "Player2's Turn";
            turn = false;
            a += 1;
        }

        else {
            button.classList.add("boxes3");
            button.innerText = "O";
            mesg.style.backgroundColor = "#FF2E63";
            mesg.innerText = "Player1's Turn"
            turn = true;
            a += 1
        }

        disablebutton(button);

        for (arr of winningpatterns) {
            // console.log(arr);
            // console.log(arr[0], arr[1], arr[2]);
            // console.log(btn[arr[0]], btn[arr[1]], btn[arr[2]]);
            // console.log(btn[arr[0]].innerText, btn[arr[1]].innerText, btn[arr[2]].innerText);

            let Firstplace = btn[arr[0]].innerText;
            let Secondplace = btn[arr[1]].innerText;
            let Thirdplace = btn[arr[2]].innerText;

            if (Firstplace != "" && Secondplace != "" && Thirdplace != "") {
                if (Firstplace === Secondplace && Secondplace === Thirdplace) {

                    if (!turn) {            //!turn means turn === false;
                        mesg.innerText = "Player 1 won the game!";
                        mesg.style.backgroundColor = "#da1a4aff";
                        mesg.style.color = "#FFD700";
                        mesg.style.boxShadow = "0px 4px 20px rgba(46, 125, 50, 0.8)";
                        menu_container.classList.remove("hidden");
                        winner.innerText = "The winner is player 1";

                    } else {
                        mesg.innerText = "Player 2 won the game!";
                        mesg.style.backgroundColor = "#05c283ff";
                        mesg.style.color = "blue";
                        mesg.style.boxShadow = "0 0 20px rgba(25, 118, 210, 0.8)";
                        menu_container.classList.remove("hidden");
                        winner.innerText = "The winner is player 2";
                    }

                    btn[arr[0]].style.backgroundColor = "#00E5FF";
                    btn[arr[1]].style.backgroundColor = "#00E5FF";
                    btn[arr[2]].style.backgroundColor = "#00E5FF";
                    disableAllButtons();
                    return;
                }
            }

        }
        if (a === 9) {
            mesg.innerText = "It's a Draw!";
            mesg.style.backgroundColor = "#00E5FF";
            mesg.style.color = "black";
            mesg.style.boxShadow = "0 0 20px rgba(25, 118, 210, 0.8)";
            menu_container.classList.remove("hidden");
            winner.innerText = "It's a Draw";
        }
    })
})
newbutton();
resetbutton();

/*
Try to understand the logic! Copied from console:
 (3) [0, 4, 8] //array

app.js:26 0 4 8  // each element of array

app.js:27 NodeList(9) [button.boxes.box0, button.boxes.box1, button.boxes.box2, button.boxes.box3, button.boxes.box4, button.boxes.box5.boxes2, button.boxes.box6, button.boxes.box7, button.boxes.box8]0: button.boxes.box01: button.boxes.box12: button.boxes.box23: button.boxes.box34: button.boxes.box45: button.boxes.box5.boxes26: button.boxes.box67: button.boxes.box78: button.boxes.box8length: 9[[Prototype]]: NodeList

app.js:28 <button class=​"boxes box0">​</button>​ <button class=​"boxes box4">​</button>​ <button class=​"boxes box8">​</button>​

app.js:25 (3) [2, 4, 6]
*/