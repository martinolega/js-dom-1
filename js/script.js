

let turnedOn = false;

const btn = document.querySelector("button");
const yellowLamp = document.getElementById("yellow-lamp");
const whiteLamp = document.getElementById("white-lamp");
const body = document.querySelector("body");

console.log(btn);

const accendiSpegni = () =>
{
    //console.log("Tasto cliccato", turnedOn);
    turnedOn = !turnedOn;

    if(turnedOn)
    {
        whiteLamp.classList = "opacity-0";
        yellowLamp.classList = "opacity-100";
        body.classList = "bg-red";
        btn.innerHTML = "Spegni!";
    }
    else
    {
        whiteLamp.classList = "opacity-100";
        yellowLamp.classList = "opacity-0";
        body.classList = "bg-black";
        btn.innerHTML = "Accendi!";
    }
}

btn.addEventListener("click", accendiSpegni);

/*
function cambiaSfondo() {
    console.log("Tasto cliccato", turnedOn);
    if (turnedOn === false)
    {
        body.classList = "bg-red";
    }
    else
    {
        body.classList = "bg-white";
    }
    turnedOn = !turnedOn;
}
*/