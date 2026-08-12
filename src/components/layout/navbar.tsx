'use client'

import Link from 'next/link'
import { Cormorant_Garamond } from 'next/font/google'
import { ModeToggle } from '../mode-toggle'
import { NavbarMobile } from './NavbarMobile'

const cormorantTitle = Cormorant_Garamond({
    variable: '--font-cormorant',
    subsets: ['latin'],
    weight: ["400", "500", "600", "700"]
})

export function Navbar() {
    return (
        <div className={`${cormorantTitle.variable} font-serif`}>
            <nav className='max-w-1xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between'>

                {/* Logo */}
                <Link href="/" className='flex items-center'>
                    <h1 className='text-base sm:text-xl dark:text-[#cfc9c0] tracking-[0.2em] sm:tracking-[0.3em]'> Historia Misteriosa </h1>
                </Link>

                {/* Links Desktop */}

                <div className='hidden md:flex items-center space-x-4'>

                    <Link href="/login" className='dark:text-[#8b8681] tracking-[0.2em] hover:text-gray-900 transition duration-300'>
                        A CAMPANHA
                    </Link>

                    <Link href="/login" className='dark:text-[#8b8681] tracking-[0.2em] hover:text-gray-900 transition duration-300'>
                        CAÇADORES
                    </Link>

                    <Link href="/login" className='dark:text-[#8b8681] tracking-[0.2em] hover:text-gray-900 transition duration-300'>
                        COMO SE JOGA
                    </Link>
                
                    <Link href="/login" className='dark:text-[#8b8681] tracking-[0.2em] hover:text-gray-900 transition duration-300'>
                        MESAS ABERTAS
                    </Link>
                    
                </div>  

                <div className='hidden md:flex items-center gap-4'>
                 <Link href="/login" className='flex items-center border-red-400 dark:text-[#f0f0f0] border p-2'>
                    ENTRAR NA SESSÃO
                </Link>
                <ModeToggle />
                </div>

        
                <NavbarMobile />

           </nav>

           <div>
           <hr className='border-t border-[#232323] w-full'/>
           </div>

        </div>
        
    )
}
