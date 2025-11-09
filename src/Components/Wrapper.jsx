import React, { createContext } from 'react'
import { useState } from 'react';
export const todocontext = createContext();
const Wrapper = (props) => {
    const [todos, settodos] = useState([
    // { id: 1, title: "Title", isCompleted: false },
  ]);
  return (
    <div>
      <todocontext.Provider value={[todos, settodos]}>
        {props.children}
      </todocontext.Provider>
    </div>
  )
}

export default Wrapper
