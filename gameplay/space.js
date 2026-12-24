//board
let board;
let boardWidth = 800;
let boardHeight = 500;
let context;

//spaceship
let shipimg = new Image();

let selectedshi = Number(sessionStorage.getItem("selectedship")||0);

shipimg.src = "../assets/ship_0" + (selectedshi + 1) + ".png";

//asteriods
let astimg = [];

astimg[0] = new Image();
astimg[0].src = "../assets/asteroid_01.png"; 

astimg[1] = new Image();
astimg[1].src= "../assets/asteroid_02.png";

astimg[2]=new Image();
astimg[2].src ="../assets/asteroid_03.png";

astimg[3]=new Image();
astimg[3].src= "../assets/asteroid_04.png";

//asteriod
let astarray = [];
let astwidth = 55;
let astheight = 55;
let astspeed = -3;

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

let gr = 0.015;
let velocityy =0;

let gameover = false;

//score
let score = 0;
let level = 1;

let keys ={
    up:false,
    down:false
};

//draw n update game
function update(){
    requestAnimationFrame(update);

    context.clearRect(0,0,board.width,board.height);

    //game over screen
    if(gameover){
        context.fillStyle = "white";
        context.textAlign = "center";

        context.font = "50px Courier New";
        context.fillText("GAME OVER",boardWidth/2,boardHeight/2);

        context.font = "22px Courier New";
        context.fillText("Final Score: "+score, boardWidth/2,boardHeight/2+45);
        document.getElementById("restart").style.display = "block";
        return;
    }

    //spaceship movement
    velocityy += gr;
    if(keys.up){
        velocityy -= 0.12;
    }

    if(keys.down){
        velocityy += 0.12;
    }

    velocityy = Math.max(Math.min(velocityy,2.5),-2.5);


    ship.y += velocityy;

    //keeping ship isndie the canvas
    //check top n bottom collision
    if(ship.y <=0 || ship.y + ship.height >= boardHeight){
        gameover = true;
        return;
    }

    context.drawImage(shipimg,ship.x,ship.y,ship.width,ship.height);

    //draw asteruids and rotate
    for(let i = 0; i < astarray.length;i++){
    let ast = astarray[i];

    ast.x += astspeed;
    ast.angle += ast.rotatesp;

    context.save();

    context.translate(ast.x + ast.width/2,ast.y + ast.height/2);
    context.rotate(ast.angle);

    context.drawImage(ast.img,-ast.width/2,-ast.height/2,ast.width,ast.height);

    context.restore();

    //check collision
    if(collision(ship,ast)){
        gameover = true;
        return;
    }

    //increase score when asteriod passes ship
    if(ast.x + ast.width< ship.x && !ast.scored){
        score++;
        ast.scored = true;
    }

    //update difficulyl level
    level = Math.floor(score/5)+1;

    //increase speed
    astspeed = -(3+(level-1)*0.5);

    }
    context.fillStyle = "white";
    context.font = "25px Courier New";
    context.textAlign ="left";
    context.fillText("Score:"+ score,20,35);
    context.fillText("Level: "+ level,20,65);
}

//create random asetiods
function placeast(){
    let size = 35 + Math.random()*35;
    let y = Math.random()*(boardHeight - size);

    let img = astimg[Math.floor(Math.random()*astimg.length)];

    let ast = {
        img: img,
        x : boardWidth,
        y : y,
        width:size,
        height:size,
        angle: 0,
        rotatesp: (Math.random()-0.5)*0.08
    };
    astarray.push(ast);
}

//spawn asteriod based on level
function moreast(){
    placeast();

    let mast = Math.max(250,1000 - (level-1)*100);

    setTimeout(moreast,mast);
}

//check collison
function collision(ship,ast){
    let pad = 8;

    return ship.x + pad < ast.x + ast.width - pad &&
           ship.x + ship.width - pad > ast.x + pad &&
           ship.y + pad < ast.y + ast.height - pad &&
           ship.y + ship.height - pad > ast.y + pad;
}

//restart game
function restart(){
    gameover = false;
    score=0;
    level = 1;

    astarray=[];
    astspeed = -3;

    ship.y = boardHeight/2;
    velocityy = 0;

    document.getElementById("restart").style.display = "none";
}

window.onload = function(){
    board = document.getElementById("board");
    board.height = boardHeight;
    board.width = boardWidth;
    
    context = board.getContext("2d");

    document.addEventListener("keydown",moveship);
    document.addEventListener("keyup",stopship);

    document.getElementById("restart").addEventListener("click",restart);

    document.getElementById("back").addEventListener("click",function(){
        window.location.href = "../menu/menu.html";
    });
    requestAnimationFrame(update);
    moreast();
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

