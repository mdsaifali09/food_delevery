import React, { useContext, useEffect } from 'react'
import { MdOutlineFoodBank } from "react-icons/md";
import { IoSearch } from "react-icons/io5";
import { FiShoppingBag } from "react-icons/fi";
import { dataContext } from '../context/UserContext';
import { food_items } from '../food';
import { useSelector } from 'react-redux';

function Navbar() {
  let { input, setinput, cats,setcates, showcart, setshowcart } = useContext(dataContext)

  useEffect(()=>{
    let newlist = food_items.filter((item)=>item.food_name.
  includes(input)||item.food_name.toLowerCase().includes(input))
  setcates(newlist)
  },[input])

 let items = useSelector(state=>state.cart)


  return (
    <div className='w-full h-[100px] bg-dark-500 flex justify-between items-center px-8'>
      <div className='w-[60px] h-[60px] bg-white flex justify-center items-center rounded-md shadow-xl'>
        <MdOutlineFoodBank className='w-[30px] h-[40px] text-green-500' />
      </div>

      <form className='w-[45%] h-[60px] bg-white flex items-center px-5 gap-5 rounded-md shadow-md md:w-[75%]'
        onSubmit={(e) => e.preventDefault()}
      >
        <IoSearch className='text-green-500 w-[20px] h-[20px]' />
        <input type='text' placeholder='search your items' className='w-[100%] outline-none text-[20px]'
          onChange={(e) => setinput(e.target.value)} value={input}
        />
      </form>

      <div className='w-[60px] h-[60px] bg-white flex justify-center items-center rounded-md shadow-xl relative'
      onClick={()=>{
        setshowcart(true)
      }}
      >
        <span className='absolute top-0 right-2 text-green-500 font-bold text-[18px]'>{items.length}</span>
        <FiShoppingBag className='w-[30px] h-[40px] text-green-500 cursor-pointer' />
      </div>


    </div>
  )
}

export default Navbar