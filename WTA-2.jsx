import "./wtcss.css";
import React from "react";
import axios from "axios";




function All(){
    const [coords,geo]=React.useState({ lat: null, long: null });
    const [weather, setWeather] = React.useState(null);

  const [itinerary, setItinerary] = React.useState([{ city: 'Paris', date: '2025-10-10' },
     { city: 'Rome', date: '2025-10-15' }]);
  const [jsonData, setJsonData] = React.useState(null);


const getLocation = () => {
  navigator.geolocation.getCurrentPosition(
    (position) => {
      const newCoords = {
        lat: position.coords.latitude,
        long: position.coords.longitude,
      };
      geo(newCoords);
      getWeather(newCoords); 
    },
    (error) => {
      console.error("Geolocation error:", error.message);
      setWeather({ error: "Unable to get location" });
    }
  );
};

const getWeather = async (coords) => {
  if (!coords.lat || !coords.long) return;
  try {
    const apiKey = "f63ea4475a79dbe2d75f416c006d195b"; 
    const url = `https://api.openweathermap.org/data/2.5/weather?lat=${coords.lat}&lon=${coords.long}&appid=${apiKey}&units=metric`;
    const res = await axios.get(url);
    setWeather(res.data);
  } catch (error) {
    setWeather({ error: "Error fetching weather" });
    console.error(error);
  }
};


const [newCity, setNewCity] = React.useState("");
const [newDate, setNewDate] = React.useState("");
const addDest=()=>{
 
    if (newCity && newDate){
        setItinerary([...itinerary,{ city: newCity, date: newDate }]);
    }
    setNewCity("");  
    setNewDate("");
  };

function xtoj(){
  const xml=`
    <booking>
      <name>Jayanth</name>
      <city>Paris</city>
      <date>2025-10-10</date>
    </booking>
  `;
   
  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(xml, "text/xml");
  
  const obj={
    name:xmlDoc.getElementsByTagName("name")[0].textContent,
    city:xmlDoc.getElementsByTagName("city")[0].textContent,
    date:xmlDoc.getElementsByTagName("date")[0].textContent
  }

  setJsonData(obj)
}
    


 

    return(
    <>
    <div className="whole">
      <div className="bottom">
    <center><h1>Smart Travel Companion Dashboard</h1></center>

    <div className="three">
    <div className="travel">
        <h3>Travel Media</h3>
      <video src="OD.mp4" controls height="200" width="300"></video><br/>
      <audio src="DT.mp3" controls></audio>
    </div>

    <div className="location">
        <h3>Locate Me</h3>
        <span id="b1">
        <button   onClick={getLocation}>Get Location </button></span>
         {coords.lat && coords.long && (
       <div>
          <p> Longitude : {coords.long} </p>
        <p>  Latitude : {coords.lat} </p>
       </div>
      )}
    </div>

    <div className="weather">
        <h3> Weather Deatails</h3>
     {weather ? (
            weather.error ? (
              <p>{weather.error}</p>
            ) : (
              <div>
              
                <p>Temperature : {weather.main.temp} °C</p>
                <p>Weather Description : {weather.weather[0].description}</p>
                <p> Humidity: {weather.main.humidity}%</p>
              </div>
            )
          ) : (
            <p>No weather data yet</p>
          )}  </div></div>

    <div className="three">
 <div className="update">
  <h3>Travel Plan Data</h3>
  <pre className="tr" >{JSON.stringify(itinerary,null,1)}</pre>
  <div className="data">
     <div>
      <label for="city">Enter city name : </label><br></br>
 
  <input 
    type="text" 
    placeholder="eg.. Mysore" 
    value={newCity} 
    id="city"
    onChange={(e) => setNewCity(e.target.value)}  /></div>
 <div><label for="date">  Enter date : </label><br></br>
  <input
    type="date"   
    placeholder="2025-10-13"
    id="date"
    value={newDate}
    onChange={(e) => setNewDate(e.target.value)} /></div></div>
  <button className="b1" onClick={addDest}>Add Destination</button>
</div>

<div className="xtoj">
      <h3>Booking XML → JSON</h3>

<table><pre className="tr">
     {`<booking>
  <name>Jayanth</name>
  <city>Paris</city>
  <date>2025-10-10</date>
</booking>`}
      </pre></table>
     <table> <button className="b2" onClick={xtoj}>Convert Booking XML</button>
      <pre>
        {jsonData && JSON.stringify(jsonData)}
      </pre></table>
</div>


    </div>




    </div>
    </div>

    </>);
}
export default All