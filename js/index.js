let city;
let dayweekst;
let dayweeknd;
let dayweekrd;
let daynum;
let day;
let dayindexst;
let dayindexnd;
let dayindexrd;
let months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
let days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
let term;
let searchcity = document.querySelector(".city-finder");
searchcity.addEventListener("input", function () {
  term = searchcity.value;
  getweather(term);
});
async function getweather(place) {
  let myhttp = await fetch(
    `https://api.weatherapi.com/v1/forecast.json?key=6adde5f0ef4145cdb28220759252310&q=${place}&days=7`
  );
  city = await myhttp.json();
  dayweekst = new Date(city.forecast.forecastday[0].date);
  dayweeknd = new Date(city.forecast.forecastday[1].date);
  dayweekrd = new Date(city.forecast.forecastday[2].date);
  dayindexst = dayweekst.getDay();
  dayindexnd = dayweeknd.getDay();
  dayindexrd = dayweekrd.getDay();
  daynum = city.forecast.forecastday[0].date.split("-", 3);
  day = daynum[2];
  display();
}

function display() {
  let cartona1 = `                        <div class="col-md-4 inner" id="column1">
                            <div class="d-flex justify-content-between align-items-center colrowh1 p-1 rounded-top-2">
                                <p>${days[dayindexst]}</p>
                                <p>${day}${months[daynum[1] - 1]}</p>
                            </div>
                            <div class="col1row p-2 rounded-bottom-2">
                                <h4 class="py-2">${city.location.name}</h4>
                                <h1 class="text-white fw-bold fs-1">${
                                    city.current.temp_c
                                    }&deg;C</h1>
                                <img src="${city.current.condition.icon}" alt="${
    city.current.condition.text
  }">
                                <p class="text-info">${
                                    city.current.condition.text
                                    }</p>
                                <p class="">
                                    <span><i class="fa-solid fa-umbrella"></i>20%</span>
                                    <span><i class="fa-solid fa-wind"></i>18 Km/h</span>
                                    <span><i class="fa-solid fa-compass"></i>East</span>
                                </p>
                            </div>
                        </div>
                        <div class="col-md-4 inner" id="column2">
                            <div class="d-flex justify-content-center rounded-top-2 colrowh2 p-1">
                                <p>${days[dayindexnd]}</p>
                            </div>
                            <div class="col2row p-2 text-center rounded-bottom-2 py-5">
                        <img src="${city.forecast.forecastday[1].day.condition.icon}" alt="${city.forecast.forecastday[1].day.condition.text}">
                                <h5 class="text-white fw-bold">${city.forecast.forecastday[1].day.maxtemp_c}&deg;C</h5>
                                <p class="">${city.forecast.forecastday[1].day.mintemp_c}&deg;</p>
                                <p class="text-info">${city.forecast.forecastday[1].day.condition.text}</p>
                        </div>
                        </div>
                        <div class="col-md-4 inner" id="column3">
                            <div class="d-flex justify-content-center colrowh3 p-1 rounded-top-2">
                                <p>${days[dayindexrd]}</p>
                            </div>
                            <div class="col3row p-2 text-center py-5 rounded-bottom-2">
                        <img src="${city.forecast.forecastday[2].day.condition.icon}" alt="${city.forecast.forecastday[2].day.condition.text}">
                                <h5 class="text-white fw-bold">${city.forecast.forecastday[2].day.maxtemp_c}&deg;C</h5>
                                <p class="">${city.forecast.forecastday[2].day.mintemp_c}&deg;</p>
                                <p class="text-info">${city.forecast.forecastday[2].day.condition.text}</p>
                        </div>
                        </div>

`;
  document.getElementById("rowdata").innerHTML = cartona1;
}

navigator.geolocation.getCurrentPosition(success, error);

function success(position) {
  let lat = position.coords.latitude;
  let lon = position.coords.longitude;
  getweather(`${lat},${lon}`);
}
function error(err) {
  console.warn(`ERROR(${err.code}): ${err.message}`);
  alert(
    `ERROR(${err.code}): ${err.message},Please allow us ro reach your location then refresh`
  );
}
