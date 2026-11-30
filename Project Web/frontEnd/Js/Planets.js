async function startJourney() {
    if (!await isLoggedIn()) {
        await updateNavigation();
        btnLogIn.click();
        return;
    }
    document.getElementById("Welcome").style.display = "none";
    document.getElementById("Planets").style.display = "flex";
}

var names = ["MERCURY", "VENUS", "EARTH", "MARS"];

var images = ["mercury.png", "venus.png", "earth.png", "mars.png"];

var descriptions = [
    "The closest planet to the Sun.",
    "The hottest planet in our solar system.",
    "Our home in the universe.",
    "The mysterious red planet."
];

async function changePlanet(i) {
    if (!await isLoggedIn()) {
        await updateNavigation();
        btnLogIn.click();
        return;
    }
    document.getElementById("PlanetName").innerHTML = names[i];

    document.getElementById("PlanetImg").src = "../../image/" + images[i];

    document.getElementById("PlanetDescription").innerHTML = descriptions[i];

    document.getElementById("PlanetNumber").innerHTML = "0" + (i + 1) + " — SOLAR SYSTEM";
}