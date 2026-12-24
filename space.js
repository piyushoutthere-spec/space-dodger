//board
let board;
let boardWidth = 800;
let boardHeight = 500;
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

let gr = 0.05;
let velocityy =0;

let keys ={
    up:false,
    down:false
};

//draw n update game
function update(){
    requestAnimationFrame(update);

    context.clearRect(0,0,board.width,board.height);

    //spaceship movement
    velocityy += gr;
    if(keys.up){
        velocityy -= 0.35;
    }

    if(keys.down){
        velocityy += 0.35;
    }

    velocityy = Math.max(Math.min(velocityy,4),-4);

    ship.y += velocityy;

    //keeping ship isndie the canvas
    ship.y = Math.max(0,Math.min(ship.y,boardHeight - ship.height));

    context.drawImage(shipimg,ship.x,ship.y,ship.width,ship.height);
}

window.onload = function(){
    board = document.getElementById("board");
    board.height = boardHeight;
    board.width = boardWidth;
    
    context = board.getContext("2d");

    requestAnimationFrame(update);

    document.addEventListener("keydown",moveship);
    document.addEventListener("keyup",stopship);
};

//keebs controls
function moveship(e){
    if (e.code == "ArrowUp"|| e.code == "Space"){
        keys.up = true;
    }
    if(e.code == "ArrowDown"){
        keys.down = true;
    }
}

function stopship(e){
    if(e.code == "ArrowUp"|| e.code == "Space"){
        keys.up = false;
    }
    if(e.code == "ArrowDown"){
        keys.down = false;
    }
}