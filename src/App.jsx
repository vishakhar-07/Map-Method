import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';

function App(){
  let foodItems = ["Dal" , "Green Vegetable" , "Roti" , "salad" , "Milk"];

  return(
    <>
    <h1>Food Items</h1>
    <ul className="list-group">
      {
        foodItems.map((item)=>(
          <li  key={item} className="list-group-item"> {item} </li>
        ))
      }
      </ul></>
  )
}

export default App;
