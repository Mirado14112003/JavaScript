const CLEFAPI = "273b8438e441490be373336d5cf53340";

// Sélecteurs HTML
const temps = document.querySelector(".temps");
const temperature = document.querySelector(".temperature");
const localisation = document.querySelector(".localisation");

const heure = document.querySelectorAll(".heure-nom-prevision");
const tempPourH = document.querySelectorAll(".heure-prevision-valeur");

const joursDiv = document.querySelectorAll(".jour-prevision-nom");
const tempJourDiv = document.querySelectorAll(".jour-prevision-temp");

const imIcon = document.querySelector(".logo-meteo");
const overlay = document.querySelector(".overlay");

// Jours FR
const joursSemaine = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"];

// Obtenir la position
if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(pos => {
        let lat = pos.coords.latitude;
        let lon = pos.coords.longitude;

        chargerMeteo(lat, lon);
    }, () => alert("Activez la géolocalisation !"));
}

// Charger la météo (version API gratuite)
async function chargerMeteo(lat, lon) {
    try {
        // --- 1) Météo actuelle ---
        const meteoActuelleURL =
            `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&lang=fr&appid=${CLEFAPI}`;

        const resActuelle = await fetch(meteoActuelleURL);
        const dataActuelle = await resActuelle.json();

        // --- 2) Prévisions 3h ---
        const meteoForecastURL =
            `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&lang=fr&appid=${CLEFAPI}`;

        const resForecast = await fetch(meteoForecastURL);
        const dataForecast = await resForecast.json();

        // ---------------------------
        // AFFICHAGE DES DONNÉES
        // ---------------------------

        // Météo actuelle
        temps.innerText = dataActuelle.weather[0].description;
        temperature.innerText = `${Math.round(dataActuelle.main.temp)}°`;
        localisation.innerText = dataActuelle.name;

        // Icône jour/nuit
        const icon = dataActuelle.weather[0].icon;
        const heureActuelle = new Date().getHours();

        if (heureActuelle >=6 && heureActuelle < 21) {
            imIcon.src = `jour/${icon}.svg`;
        } else {
            imIcon.src = `nuit/${icon}.svg`;
        }

        // PREVISION 3H
        for (let i = 0; i < 7; i++) {
            let heureFuture = new Date(dataForecast.list[i * 3].dt * 1000).getHours();
            heure[i].innerText = `${heureFuture}h`;

            tempPourH[i].innerText = `${Math.round(dataForecast.list[i * 3].main.temp)}°`;
        }

        // PREVISION 7 JOURS (reconstruction)
        let dailyTemps = {};

        dataForecast.list.forEach(entry => {
            let date = new Date(entry.dt * 1000);
            let jour = date.getDay();

            if (!dailyTemps[jour]) {
                dailyTemps[jour] = [];
            }
            dailyTemps[jour].push(entry.main.temp);
        });

        let index = 0;
        for (let jour in dailyTemps) {
            if (index < 7) {
                joursDiv[index].innerText = joursSemaine[jour];
                let moy = dailyTemps[jour].reduce((a, b) => a + b) / dailyTemps[jour].length;
                tempJourDiv[index].innerText = `${Math.round(moy)}°`;
                index++;
            }
        }

        // Faire disparaître le loader
        overlay.classList.add("disparition");

    } catch (e) {
        console.error(e);
        alert("Impossible de charger les données météo.");
    }
}