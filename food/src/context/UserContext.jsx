import React, { createContext, useState } from 'react'
import { food_items } from '../food'
export const  dataContext=createContext()
function UserContext({children}) {
    
    let [cats, setcates] = useState(food_items)
    
    let [input, setinput] = useState("")
    let [showcart, setshowcart] = useState(false)
    let data ={
        input,
        setinput,
        cats,
        setcates,
        showcart,
        setshowcart
    }
  return (
    <div>
        <dataContext.Provider value={data}>
      {children}
        </dataContext.Provider>
    </div>
  )
}

export default UserContext