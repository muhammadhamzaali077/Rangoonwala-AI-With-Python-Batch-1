const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

let board = ["","","","","","","","",""];
let currentPlayer = "X";
let gameOver = false;

const winPatterns = 
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];

cells.forEach(cell=>{
    cell.addEventListener("click",playGame);
});

function playGame(){

    const index = this.dataset.index;

    if(board[index]!=="" || gameOver) return;

    board[index]=currentPlayer;
    this.textContent=currentPlayer;
    this.classList.add(currentPlayer.toLowerCase());

    if(checkWinner()){
        statusText.textContent=`🎉 Player ${currentPlayer} Wins!`;
        gameOver=true;
        return;
    }

    if(!board.includes("")){
        statusText.textContent="🤝 It's a Draw!";
        gameOver=true;
        return;
    }

    currentPlayer=currentPlayer==="X" ? "O":"X";
    statusText.textContent=`Player ${currentPlayer}'s Turn`;
}

function checkWinner(){

    return winPatterns.some(pattern=>{

        const [a,b,c]=pattern;

        return board[a] &&
               board[a]===board[b] &&
               board[b]===board[c];

    });

}

function restartGame(){

    board=["","","","","","","","",""];
    currentPlayer="X";
    gameOver=false;

    statusText.textContent="Player X's Turn";

    cells.forEach(cell=>{
        cell.textContent="";
        cell.className="cell";
    });

}