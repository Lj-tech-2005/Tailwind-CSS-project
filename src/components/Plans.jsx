import React from 'react'

export default function Plans() {
    return (
        <div className='mx-w[1240px] p-9  flex-wrap flex justify-center gap-9'>

            <div className='w-[300px] hover:scale-105 duration-100 cursor-pointer p-5 flex flex-col rounded items-center gap-5 shadow-xl'>
                <div className='text-center'>
                    <img className='h-[50px] ms-5  inline' src="single.png" alt="" />
                </div>
                <h1 className='font-bold text-2xl'>Web Development</h1>
                <h1 className='font-bold text-3xl'>$149</h1>
                <p className='border-b border-[gray] pb-3'>lorem ipsum is simply</p>
                <p className='text-center border-b pb-3 border-[gray] '>lorem ipsum is simply dummy text of the printing</p>
                <p className='border-b border-[gray] pb-3 '>lorem ipsum is simply dummy</p>
                <button className='bg-[#00df9a] p-2 rounded cursor-pointer'> Start Trial</button>

            </div>
            <div className='w-[300px] p-5 hover:scale-105 duration-100 cursor-pointer flex flex-col bg-gray-100 rounded items-center gap-5 shadow-xl'>
                <div className='text-center'>
                    <img className='h-[50px] ms-5  inline' src="double.png" alt="" />
                </div>
                <h1 className='font-bold text-2xl'>Web Development</h1>
                <h1 className='font-bold text-3xl'>$149</h1>
                <p className='border-b border-[gray] pb-3'>lorem ipsum is simply</p>
                <p className='text-center border-b pb-3 border-[gray] '>lorem ipsum is simply dummy text of the printing</p>
                <p className='border-b border-[gray] pb-3 '>lorem ipsum is simply dummy</p>
                <button className='text-[#00df9a] bg-black cursor-pointer p-2 rounded'> Start Trial</button>

            </div>
            <div className='w-[300px] hover:scale-105 duration-100 cursor-pointer p-5 flex flex-col rounded items-center gap-5 shadow-xl'>
                <div className='text-center'>
                    <img className='h-[50px] ms-5  inline' src="triple.png" alt="" />
                </div>
                <h1 className='font-bold text-2xl'>Web Development</h1>
                <h1 className='font-bold text-3xl'>$149</h1>
                <p className='border-b border-[gray] pb-3'>lorem ipsum is simply</p>
                <p className='text-center border-b pb-3 border-[gray] '>lorem ipsum is simply dummy text of the printing</p>
                <p className='border-b border-[gray] pb-3 '>lorem ipsum is simply dummy</p>
                <button className='bg-[#00df9a] p-2 rounded cursor-pointer'> Start Trial</button>

            </div>
         
        

        </div>
    )
}
