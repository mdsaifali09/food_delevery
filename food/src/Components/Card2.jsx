import React from 'react'
import image1 from "../assets/image1.avif"
import { ImBin } from "react-icons/im";
import { useDispatch } from 'react-redux'
import { DecrementQty, IncrementQty, RemoveItems } from '../redux/cartSlice'
function Card2({name,id,price,image,qty}) {
    let dispatch =useDispatch()
    return (
        <div className='w-full h-[120px]  p-2 shadow-lg flex justify-between'>
            <div className='w-[60%] h-full flex gap-5'>
                <div className='w-[60%] h-full overflow-hidden rounded-lg'>
                    <img src={image} alt='' className='object-cover'/>
                </div>
                <div className='w-[40%] h-full flex flex-col gap-5'>
                    <div className='text-lg text-gray-600 font-semibold'>{name}</div>

                    <div className='w-[110px] h-[50px] bg-slate-400 flex rounded-lg shadow-lg overflow-hidden border-2 border-green-400 text-xl'>
                        <button className='w-[30%] h-full bg-white flex justify-center items-center text-green-400 hover:bg-gray-400' onClick={()=>{
                            qty>1?dispatch(DecrementQty(id)):1
                        }}>-</button>
                        <span className='w-[40%] h-full bg-slate-200 flex justify-center items-center text-green-400'>{qty}</span>
                        <button className='w-[30%] h-full bg-white flex justify-center items-center text-green-400 hover:bg-gray-400' onClick={()=>{
                            dispatch(IncrementQty(id))
                        }}>+</button>
                    </div>
                </div>
            </div>

            <div className='flex flex-col justify-start items-end gap-6'>
             <span className='font-semibold text-green-400 text-xl'>{price}/-</span>
             <ImBin className='font-semibold text-red-500 w-[30] h-[30px] cursor-pointer' onClick={()=>dispatch(RemoveItems(id))}/>
            </div>

        </div>
    )
}

export default Card2