let valuesearch = document.getElementById("valuesearch"); // Input box
let city = document.getElementById("city");
let temprature = document.getElementById("temprature");
let description = document.getElementById("description");
let Humidity = document.getElementById("Humidity");
let clouds = document.getElementById("clouds");
let pressure = document.getElementById("pressure");
let form = document.querySelector("form");

let id = '773ea18eef40c4581135372b30bdbe49'; // Aapki API Key
let urlBase = 'https://api.openweathermap.org/data/2.5/weather?units=metric&appid=' + id;

form.addEventListener("submit", (event) => {
    event.preventDefault(); // Correction 1: 'e' ki jagah 'event'
    if (valuesearch.value != '') {
        searchWeather();
    }
});

const searchWeather = () => {
    // Correction 2: URL mein city ka naam joda "&q=" karke
    fetch(urlBase + "&q=" + valuesearch.value)
        .then((response) => response.json())
        .then((data) => {
            console.log(data); // Console check karein data aaya ya nahi
            
            if (data.cod == 200) {
                // Data screen par lagana
                city.querySelector("figcaption").innerText = data.name;
                city.querySelector("img").src = `https://flagsapi.com/${data.sys.country}/shiny/32.png`;
                
                temprature.querySelector("img").src = `http://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;
                temprature.querySelector("figcaption").querySelector("span").innerText = Math.round(data.main.temp);
                description.innerText = data.weather[0].description;

                clouds.innerText = data.clouds.all ;
                Humidity.innerText = data.main.humidity ;
                pressure.innerText = data.main.pressure ;
            }else{
                main.classlist.add('error');
                setTimeout(() => {
                    main.classlist.remove('error');
                }, 1000);
            }
            valuesearch.value = ''; // Input box ko clear karna
            
                 
        })
        const initApp = () => {
            valuesearch.value = 'Washington';
            searchWeather();
     } // Correction 3: Brackets band kiye
    }
