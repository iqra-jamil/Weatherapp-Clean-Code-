import { useEffect, useState } from "react";
import "./App.css";
import Searchbar from "./assets/Components/Searchbar";
import Weathercard from "./assets/Components/Weathercard";
function App() {
  //If you start with `{}`, React thinks data is already there but actually it’s empty, so when you try `apiData.main` it breaks.
  // If you start with `null`, React knows nothing is there yet, so you can check first before using it.

  const [apiData, setapiData] = useState(null); //will work
  //const [apiData, setapiData] = useState({}); error
  //const [apiData, setapiData] = useState({main:{} , weather:[]}); will work
  let [inputVal, setinputval] = useState("");
  let [error, setError] = useState("");
  //fetch data from api and print it on console
  let apiUrl = `https://api.openweathermap.org/data/2.5/weather?q=${inputVal}&appid=${
    import.meta.env.VITE_API_KEY
  }`;
  function showData() {
    if (inputVal) {
      fetch(apiUrl)
        .then((response) => response.json())
        .then((data) => {
          if (Number(data.cod) !== 200) {
            throw new Error(data.message); //catch block main chala jay ga
          }
          console.log(data);
          setapiData(data);
          setError("");
          setinputval("");
          //console.log(data.main.temp)
        })
        .catch((err) => {
          console.error("Error");
          setError("City not found");
          setTimeout(() => {
            setError("");
          }, 3000);
          setinputval("");
          setapiData("");
        });
    } else {
      alert("Type City Name");
    }
  }
  

  return (
    <>
      <div className="flex justify-center flex-col items-center h-[500px] bg-black   w-[600px] ml-[400px] mt-[90px] rounded-2xl  space-y-6  text-white">
        <h1 className="text-5xl">Weather app</h1>
        <div>
          <input
            type="text"
            placeholder="type city"
            className="p-2"
            value={inputVal}
            onChange={(e) => setinputval(e.target.value)}
          />

          <button
            className="bg-sky-500 p-2 rounded-tr-xl rounded-br-xl"
            onClick={showData}
          >
            Search
          </button>
        </div>
        {apiData && <Weathercard apiData={apiData} />}

        {error && <p className="text-red-500">{error}</p>}
      </div>
    </>
  );
}

export default App;

//input tag ke property hoti h .value like: onchange((e)=>setinputval(e.target.value))
//you input will be an uncontrolable component with value={inputVal},so setinputval("") will not work if we dont use it
//after show data function
// useEffect(() => {
  //   console.log("updated api value", apiData);
  //   if(apiData.main){
  //   console.log("APi DATA TEMP" ,apiData.main.temp)
  //   }
  // }, [apiData]);
  //Explanation :
  // console.log(data.main.temp) inside fetch doesn’t give error because at that point data is the real API response (it always has main).
  // But in useEffect, the first render runs with your initial state {} (which has no main). That’s why apiData.main is undefined there and you get error.
