//menu buttons
let play = document.getElementById("play");
let changesh = document.getElementById("changeship");

//open game
play.addEventListener("click",function(){
    window.location.href = "../gameplay/index.html";
});

//open ship selection
changesh.addEventListener("click",function(){
    window.location.href = "ships.html";
});