import React from 'react'
import { FaFacebookSquare, FaInstagram, FaTwitterSquare, FaGithubSquare } from "react-icons/fa";


export default function Footer() {
    return (
        <div className='bg-[#2699fb] p-9'>
            <div className='mx-w[1240px] justify-center sm:grid py-9  md:grid-cols-4 lg:grid-cols-5 mx-auto'>

                <div className='py-9 flex flex-col gap-8  p-9 col-span-2'>
                    <h1 className='text-2xl md:text-4xl font-bold'>Ws cube tech</h1>
                    <p className='text-white'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquid aliquam, autem expedita officia iusto id nesciunt alias quis unde aut neque iste! Recusandae corrupti, est voluptas quisquam qui voluptate velit.</p>
                    <div className='flex text-white gap-9 text-3xl'>
                        <FaFacebookSquare />
                        <FaInstagram />
                        <FaTwitterSquare />
                        <FaGithubSquare />

                    </div>
                </div>

                <div className='ms-9'>
                    <ul className='flex flex-col justify-center mt-13 gap-5 text-white'>
                        <li className='text-black'>Solutions</li>
                        <li>Analytics</li>
                        <li>Markiting</li>
                        <li>Commerce</li>
                        <li>Insights</li>
                    </ul>
                </div>

                <div className='ms-9'>

                    <ul className='flex flex-col justify-center mt-13 gap-5 text-white'>
                        <li className='text-black'>Support</li>
                        <li>Pricing</li>
                        <li>Documentation</li>
                        <li>Guides</li>
                        <li>API Status</li>
                    </ul>

                </div>
                <div className='ms-9'>
                    <ul className='flex flex-col justify-center mt-13 gap-5 text-white'>
                        <li className='text-black'>Company</li>
                        <li>About</li>
                        <li>Blog</li>
                        <li>Jobs</li>
                        <li>Press</li>
                        <li>Careers</li>
                    </ul>

                </div>







            </div>
        </div>
    )
}
