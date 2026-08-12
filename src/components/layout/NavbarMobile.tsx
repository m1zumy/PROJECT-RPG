'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { ModeToggle } from '../mode-toggle'

export function NavbarMobile() {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <div className="md:hidden">
            <div className="flex items-center gap-4">
                <ModeToggle />

                <button
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label="Abrir menu"
                    className="dark:text-[#8b8681] p-1"
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {isOpen && (
                <div className="flex flex-col items-start gap-4 px-6 py-6 border-t border-[#232323]">
                    <Link href="/login" className='dark:text-[#8b8681] tracking-[0.2em] hover:text-gray-900 transition duration-300' onClick={() => setIsOpen(false)}>
                        A CAMPANHA
                    </Link>

                    <Link href="/login" className='dark:text-[#8b8681] tracking-[0.2em] hover:text-gray-900 transition duration-300' onClick={() => setIsOpen(false)}>
                        CAÇADORES
                    </Link>

                    <Link href="/login" className='dark:text-[#8b8681] tracking-[0.2em] hover:text-gray-900 transition duration-300' onClick={() => setIsOpen(false)}>
                        COMO SE JOGA
                    </Link>

                    <Link href="/login" className='dark:text-[#8b8681] tracking-[0.2em] hover:text-gray-900 transition duration-300' onClick={() => setIsOpen(false)}>
                        MESAS ABERTAS
                    </Link>

                    <Link href="/login" className='flex items-center border-red-400 dark:text-[#f0f0f0] border p-2' onClick={() => setIsOpen(false)}>
                        ENTRAR NA SESSÃO
                    </Link>
                </div>
            )}
        </div>
    )
}
