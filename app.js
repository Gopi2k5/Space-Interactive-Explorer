const planets = document.querySelectorAll('.planet');

const infoPanel =
document.getElementById('infoPanel');

const planetName =
document.getElementById('planetName');

const planetDescription =
document.getElementById('planetDescription');

/* TYPE WRITER EFFECT */

function typeText(text, element, speed = 10){

    element.innerHTML = "";

    let i = 0;

    function typing(){

        if(i < text.length){

            element.innerHTML += text.charAt(i);

            i++;

            setTimeout(typing, speed);

        }

    }

    typing();

}

/* PLANET CLICK */

planets.forEach((planet) => {

    planet.addEventListener('click', () => {

        const name =
        planet.dataset.name;

        const description =
        planet.dataset.description;

        planetName.innerText = name;

        typeText(description,
        planetDescription, 15);

        infoPanel.classList.add('show');

    });

});