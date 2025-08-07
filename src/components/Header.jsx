import React, { useState } from 'react'
import Navmenu from './Navmenu'
import { AiOutlineBars } from "react-icons/ai";
import { AiOutlineClose } from "react-icons/ai";

export default function Header() {

    const [toggle, settoggle] = useState(false);


    return (
        <div className='bg-[#2699fb] p-4 py-[20px]'>
            <div className='max-w-[1240px]  flex justify-between items-center mx-auto'>
                <div className='text-3xl font-bold'>
                    Ws cube tech
                </div>

                {

                    toggle ?
                        <AiOutlineClose onClick={() => settoggle(!toggle)} className='text-white text-2xl cursor-pointer md:hidden block' />
                        :

                        <AiOutlineBars onClick={() => settoggle(!toggle)} className='text-white text-2xl cursor-pointer md:hidden block ' />
                }


                <Navmenu navstyle={"hidden md:flex gap-5 text-white cursor-pointer "} />
                <Navmenu navstyle={`fixed top-0 p-5 flex flex-col gap-8 duration-300  h-screen bg-black opacity-85 w-[60vw] md:hidden  text-white cursor-pointer ${toggle ? "left-[0] " : " left-[-100%]"} `} />



            </div>

        </div>
    )
}




