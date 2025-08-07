import React from 'react'

export default function Navmenu({ navstyle }) {
    return (
        <div className={navstyle} >
            <ul className='hover:text-[blue]'>
                <li>Home</li>
            </ul>
            <ul className='hover:text-[yellow]' >
                <li>About</li>
            </ul>
            <ul className='hover:text-[pink]'>
                <li>Contact</li>
            </ul>
            <ul className='hover:text-[red]'>
                <li>Services</li>
            </ul>

        </div>
    )
}
