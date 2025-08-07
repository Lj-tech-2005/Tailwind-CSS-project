import React from 'react'

export default function Newslatter() {
    return (
        <div className='bg-[#2699fb]'>

            <div className='max-w-[1240px] py-15 md:flex  p-6 justify-center gap-40 items-center mx-auto'>
                <div className=''>
                    <h1 className='text-white text-[40px] font-bold'>When to learn I.T skills?</h1>
                    <p className='text-white'>Sign up to our newsletter and stay up to date.</p>
                </div>
                <div className='  '>
                    <input className='bg-white  outline-none p-2 rounded' type="text" placeholder='Email' />
                    <button className='bg-black p-2 mt-5 lg:ms-3 cursor-pointer px-8 rounded text-white'>Notify Me</button>
                    <br />
                    <p className='text-white mt-3'>We care about the protection of your data. Read our  <br />
                    <span className='text-black'>
                        Privacy Policy.
                    </span>
                    </p>
                   
                   

                </div>
            </div>
        </div>
    )
}
