const PI = 3.1415;
const G =  6.67e-11;

function calculateTime(){
    let radius = parseFloat (document.getElementById("input-radius").value);
    let mass= parseFloat(document.getElementById("input-mass").value);
    let time = Math.sqrt ( ( 4 * (PI**2) * (radius**3) ) / (G * mass));
    let result = `The time is ${time}`;

    document.getElementById("result").innerText = result;

}

