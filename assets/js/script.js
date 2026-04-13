
const divs = document.querySelectorAll('.div1, .div2, .div3, .div4');

divs.forEach(function(div) {
    div.addEventListener('click', function() {
        div.style.backgroundColor = 'black';
    });
});

const ele = document.getElementById("ele1");

if (ele) {
    function pintar(color = 'green') {
        ele.style.backgroundColor = color;
    }
    ele.addEventListener("click", function() {
        pintar('yellow');
    });
}

let colorA = 'pink';
let colorS = 'orange';
let colorD = 'lightblue';

document.addEventListener('keydown', function(event) {
    const key = document.getElementById('key');

    if (!key) return; 

    if (event.key === 'a') {
        key.style.backgroundColor = colorA;
    } else if (event.key === 's') {
        key.style.backgroundColor = colorS;
    } else if (event.key === 'd') {
        key.style.backgroundColor = colorD;
    } else if (event.key === 'q') {
        crearDiv('purple');
    } else if (event.key === 'w') {
        crearDiv('gray');
    } else if (event.key === 'e') {
        crearDiv('brown');
    }
});

function crearDiv(color) {
    const nuevoDiv = document.createElement('div');
    nuevoDiv.style.width = '200px';
    nuevoDiv.style.height = '200px';
    nuevoDiv.style.backgroundColor = color;
    nuevoDiv.style.border = '1px solid black';
    document.body.appendChild(nuevoDiv);
}