import React, { Fragment } from "react";
import { useState } from "react";
import Create from "./Components/Create";
import Read from "./Components/Read";
const App = () => {
  return (
    <div className="w-screen h-screen bg-zinc-700 flex p-10 gap-5" >
        <Create/>
        <hr />
        <Read/>
      
    </div>
  );
};

export default App;


//how i did it earlier by props drilling
{/* <Create todos={todos} settodos={settodos}/>
        <hr />
        <Read todos={todos} settodos={settodos}/> */}