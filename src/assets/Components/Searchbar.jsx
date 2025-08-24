import React, { useState } from 'react'

const Searchbar = (props) => {
  let [inputVal,setinputval]=useState("");
  return (
    <div>
      <input type="text" placeholder='type city'className='p-2' onChange={(e)=>e.target.inputVal}/>
      <button className='bg-sky-500 p-2 rounded-tr-xl rounded-br-xl' onClick={props.showData}>Search</button>
    </div>
  )
}

export default Searchbar
