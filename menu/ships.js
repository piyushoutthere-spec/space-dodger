//ships
let ships = document.querySelectorAll(".ship");
let back = document.getElementById("back");

let selectsh = 0;

//select a ship
ships.forEach(function(ship,index){
    ship.addEventListener("click",function(){
        ships.forEach(function(s){
            s.classList.remove("active");
        });
        ship.classList.add("active");
        selectsh = index;
    });
});

//default ship
ships[0].classList.add("active");

//bacl to menu
back.addEventListener("click",function(){
    window.location.href = "menu.html";
});