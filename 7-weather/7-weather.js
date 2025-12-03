function weather(){
   const city = document.getElementById("city")
   const tem = document.querySelector("#tem");
   const  dese = document.querySelector("#desc");
   const search = document.querySelector("#search").value.trim();
// const url = "https://api.openweathermap.org/data/2.5/weather?q="+ search +"&APPID=72196b93ce2ac13c64b9e59e8cdd398a"
const url ="https://api.openweathermap.org/data/2.5/weather?q="+ search +"&appid=72196b93ce2ac13c64b9e59e8cdd398a&units=metric"

fetch(url)
.then(function (xyz){
    return xyz.json();
})
.then(function(result){
    // console.log(result)
    city.innerText ="city: " + result.name;
    tem.innerText = "Temperature: " + Math.floor(result.main.temp) + " °C";

    // tem.innerText ="Temperature:"+ Math.floor(result.main.temp-273.15 ) ;
    dese.innerText ="Description: "+ result.weather[0].description;
   document.querySelector("#search").value = "";
})
// .catch(function(error){
   
//     city.innerHTML="<span class='error'> City Not Found</span>"
// });
}