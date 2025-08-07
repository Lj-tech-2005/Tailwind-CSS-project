import React from 'react'

export default function Experts() {
    return (
        <div className='max-w-[1240px] mx-auto   md:grid grid-cols-2'>
            <div className=' p-10'>
                <img className='w-2xl' src="laptop.jpg" alt="" />
            </div>
            <div className=' flex flex-col items-start justify-center p-8  gap-4'>
                <h1 className='text-[#00df9a]'>LEARN FROM EXPERTS</h1>
                <p className='text-justify'>Lorem ipsum dolor sit amet consectetur adipisicing elit. At recusandae delectus qui in aspernatur sint beatae consequatur itaque magnam quisquam, amet libero aperiam officiis, aliquam dolores laudantium voluptatum harum. Cupiditate!</p>
                <button className='bg-black p-3 cursor-pointer px-8 rounded-2xl text-white'>Get started</button>
                

            </div>

        </div>
    )
}
