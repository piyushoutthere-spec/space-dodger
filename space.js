//board
let board;
let boardWidth = 500;
let boardHeight = 600;
let context;

//spaceship
let shipimg = new Image();
shipimg.src = "assets/ship_01.png";

//asteriods
let astimg = [];

astimg[0] = new Image();
astimg[0].src = "assets/asteriods_01.png"; 

astimg[1] = new Image();
astimg[1].src= "assets/asteriods_02.png";

astimg[2]=new Image();
astimg[2].src ="assets/asteriods_03.png";

astimg[3]=new Image();
astimg[3].src= "assets/asteriods_04.png";

//spaceship position
let shipWidth = 48;
let shipHeight = 36;
let shipX = boardWidth/8;
let shipY= boardHeight/2;

let ship = {
    x:shipX,
    y:shipY,
    width: shipWidth,
    height: shipHeight
};

//draw n update game
function update(){
    requestAnimationFrame(update);

    context.clearRect(0,0,board.width,board.height);

    context.drawImage(shipimg,ship.x,ship.y,ship.width,ship.height);
}

window.onload = function(){
    board = document.getElementById("board");
    board.height = boardHeight;
    board.width = boardWidth;
    
    context = board.getContext("2d");

    requestAnimationFrame(update);
};