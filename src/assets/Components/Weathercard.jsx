import React from 'react'

const Weathercard = (props) => {
  return (

        <>
        <div className='space-y-2.5'>
            <h1>City : {props.apiData.name}</h1>
             <h1>Country: {props.apiData.sys.country}</h1>
           <p className='flex'>Status :<img className="w-20 h-20"  src = {`https://openweathermap.org/img/wn/${props.apiData.weather[0].icon}.png`}/></p>
           <h1>temprature :{Math.round(props.apiData.main.temp-273.15)+"°C"}</h1>
           <p>Condition : {props.apiData.weather[0].main} </p>
           <p>Humidity : {props.apiData.main.humidity +"%"}</p>
           <p>Wind: {Math.round(props.apiData.wind.speed ) +" km/h"}</p>
        </div>
          
        </>

  )
}

export default Weathercard
