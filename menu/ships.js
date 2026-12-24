//ships
let ships = document.querySelectorAll(".ship");
let back = document.getElementById("back");
let select = document.getElementById("select");

let selectsh = 0;

//load saved ship
let savedship= sessionStorage.getItem("selectedship");

if(savedship !== null){
    selectsh = Number(savedship);
}

//highlighted selected a ship
ships.forEach(function(ship,index){

    if(index=== selectsh){
        ship.classList.add("active");
    }
    ship.addEventListener("click",function(){
        ships.forEach(function(s){
            s.classList.remove("active");
        });
        ship.classList.add("active");
        selectsh = index;

        select.innerText = "SELECT";
    });
});

//save selected ship
select.addEventListener("click",function(){
    sessionStorage.setItem("selectedship",selectsh);
    select.innerText = "SELECTED!";
});

//bacl to menu
back.addEventListener("click",function(){
    window.location.href = "menu.html";
});