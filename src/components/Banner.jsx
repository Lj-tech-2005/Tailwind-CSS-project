import React from 'react'
import { ReactTyped } from "react-typed";

export default function Banner() {
    return (
        <div className='bg-[#2699fb] py-[100px]'>
            <div className='max-w-[1240px] my-[100px] text-center font-bold mx-auto'>
                <div className='text-2xl md:text-3xl mt-3'>Learn with us</div>
                <h2 className='text-white text-3xl md:text-[60px] mt-3'>Grow with us</h2>
                <div className='text-3xl md:text-[50px] text-white mt-3'>
                    learn
                    <ReactTyped
                    className='pl-3'
                        strings={[
                            "Web Development",
                            "Digital Markiting",
                            "Ethical Hacking",
                        ]}
                        typeSpeed={40}
                        backSpeed={50}
                        loop
                    >

                    </ReactTyped>

                </div>
                <button className='bg-black p-3 mt-9 cursor-pointer px-8 rounded-2xl text-white'>Get started</button>

            </div>


        </div>
    )
}
