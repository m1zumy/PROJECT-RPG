'use client'

import Link from 'next/link'
import Image from 'next/image'

export function Hero() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center max-w-1xl mx-auto md:divide-x divide-[#232323]">
            <div className="gap-4 p-6 md:p-[88px]">
                <h5 className='dark:text-[#8b8681]'> <span className="bg-red-400 mr-2 rounded-full h-3 w-3  animate-pulse inline-block">  </span> TERROR INVESTIGATIVO · MESTRE · AO VIVO</h5>

                <h2 className="text-4xl md:text-6xl lg:text-8xl font-medium p-2"> O Mundo Que Se Lembra Demais</h2>

                <p className='dark:text-[#CCCCCC] text-lg sm:text-2xl p-2'> Algumas pessoas viram uma coisa que não deviam ter visto. O mundo notou. E o mundo não esquece. </p>

                <p className='dark:text-[#888888] p-2'> Uma campanha de mesa jogada em tempo real, com um mestre conduzindo a história do outro lado da tela. Nada aqui é gerado: as cenas são liberadas por uma pessoa, os dados são rolados de verdade, e as consequências ficam.</p>

                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-2 w-full sm:w-max gap-4">
                    <Link href="/login" className='border dark:border-[#6A1B1A] border-red-400 dark:text-[#ffffff] p-1.5'>
                        Entrar na sessão de hoje
                    </Link>

                    <Link href="/login" className='border dark:border-[#333333] border-gray-300 dark:text-[#B0B0B0] text-gray-700 p-1.5'>
                        Ver Os Nove Caçadores
                    </Link>

                </div>
            </div>


            <div className="flex justify-between items-center p-4">
                <Image src="/1.1cenario.svg" alt="Hero Image" width={480} height={480} className="dark:filter dark:invert w-full max-w-[480px] h-auto"/>
                <p className='rotate-90 text-3xl sm:text-5xl lg:text-7xl hidden md:block'> Cenario 1.1 </p>
            </div>

            <div className="col-span-1 md:col-span-2 flex justify-center items-center p-[10px]">
                <hr className='border-t border-[#232323] w-full'/>
            </div>
        </div>
    )
}