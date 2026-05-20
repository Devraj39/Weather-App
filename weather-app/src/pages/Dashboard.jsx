import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

function Dashboard(){

const navigate = useNavigate();

const [city,setCity] = useState("");
const [weather,setWeather] = useState(null);
const [history,setHistory] = useState([]);
const [loading,setLoading] = useState(false);

function logout(){

localStorage.removeItem("token");
localStorage.removeItem("username");

navigate("/");

}

async function getWeather(){

if(!city) return;

try{

setLoading(true);

const response = await fetch(
`http://localhost:5000/api/weather?city=${city}`
);

const data = await response.json();

setWeather(data);

getHistory();

}
catch(err){

console.log(err);

}

finally{

setLoading(false);

}

}

async function getHistory(){

try{

const response = await fetch(
"http://localhost:5000/api/history"
);

const data = await response.json();

setHistory(data);

}
catch(err){

console.log(err);

}

}

async function clearHistory(){

try{

await fetch(
"http://localhost:5000/api/history",
{
method:"DELETE"
}
);

setHistory([]);

}
catch(err){

console.log(err);

}

}

useEffect(()=>{

getHistory();

},[]);

const iconCode=
weather?.weather?.[0]?.icon;

const iconURL=
`https://openweathermap.org/img/wn/${iconCode}@2x.png`;

return(

<div className="container">

<div className="card">

<div className="dashboard-top">

<h1>
Welcome {localStorage.getItem("username")}
</h1>

<button
className="logout-btn"
onClick={logout}
>

Logout

</button>

</div>

<div className="search-box">

<input
type="text"
placeholder="Enter city..."
value={city}
onChange={(e)=>setCity(e.target.value)}
onKeyDown={(e)=>{

if(e.key==="Enter"){
getWeather();
}

}}
/>

<button
onClick={getWeather}
>

Search

</button>

</div>

{

loading &&

<h3>

Loading...

</h3>

}

{

weather && (

<div className="weather-card">

<img
className="weather-icon"
src={iconURL}
alt="weather"
/>

<h2>

{weather.name}

</h2>

<h1>

{weather.main.temp}°C

</h1>

<p>

{weather.weather[0].description}

</p>

<p>

💧 Humidity:
{weather.main.humidity}%

</p>

<p>

💨 Wind:
{weather.wind.speed} m/s

</p>

<p>

🌡️ Feels Like:
{weather.main.feels_like}°C

</p>

</div>

)

}

<div className="history">

<div
style={{
display:"flex",
justifyContent:"space-between",
alignItems:"center"
}}
>

<h2>

Recent Searches

</h2>

<button
className="delete-btn"
onClick={clearHistory}
>

🗑️ Clear

</button>

</div>

{

history.map((item)=>(

<div
className="history-item"
key={item._id}
>

{item.city}

</div>

))

}

</div>

</div>

</div>

)

}

export default Dashboard;