'use client'
import React from 'react'
import Link from 'next/link';
import { FaBug } from "react-icons/fa"
import { usePathname } from 'next/navigation';
import classnames from 'classnames';


const links= [
    {name : 'Dashboard', path: '/'},
    {name : 'Issues', path: '/issues'},

]
const Navbar = () => {
  const pathname = usePathname();
  console.log(pathname);
  
  return (
    <nav className='flex space-x-6 item-center border-b mb-5 px-5 h-14 items-center '>
        <Link href= '/'><FaBug/></Link>
        <ul className='flex space-x-6'>
            {links.map((link)=>{
                return (
                 <Link
                  key={link.path}
                  className={classnames({
                    'text-zinc-900' : link.path === pathname,
                    'text-zinc-500' : link.path !== pathname,
                    'hover:text-zinc-800 transition-colors': true
                  })}
                
                  href={link.path}>
               {link.name}
                 </Link>

                )
            })} 
        </ul>
    </nav>
  )
}

export default Navbar