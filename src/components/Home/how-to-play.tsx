export function HowToPlay() {
    return (
        <div className="p-10">

            <div className="flex justify-between items-center">
            <h3> 03 · COMO SE JOGA? </h3>
            <hr className="border-t border-gray-400 w-[88%] ml-4"/>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <h3 className="text-6xl font-medium p-5 pt-7 pb-1.5"> Seis atributos, dois medidores, um mestre que não avisa antes. </h3>
                    <p className="text-xl p-5 text-gray-400">Vontade, Percepção, Instinto, Conhecimento, Convicção e Ofício, de 1 a 6. Você rola 1d20 e soma o atributo. O mestre vê o resultado no mesmo instante que você — às vezes rola escondido, e você só descobre pelo que acontece depois.</p>
                </div>
                <div className="border border-gray-400 pt-2">
                    <div className="grid grid-cols-[1fr_8fr] gap-4 p-2">
                       <div className="relative font-bold flex items-center justify-center text-3xl">
                        1
                       </div>
                       <div>
                        <h6 className="font-medium text-2xl items-center text-foreground"> Escolha um Personagem </h6>
                        <p className="text-gray-400"> Nove fichas prontas, cada uma com o motivo dela para não ter ido à polícia. </p>
                       </div>
                    </div>
                            <hr className="border-t border-gray-400 w-full" />
                    <div className="grid grid-cols-[1fr_8fr] gap-4 p-2">
                       <div className="relative font-bold flex items-center justify-center text-3xl">
                        2
                       </div>
                       <div>
                        <h6 className="font-medium text-2xl items-center text-foreground"> Entre na sessão </h6>
                        <p className="text-gray-400"> A cena atual, a ficha e o log ficam na mesma tela. Nada de procurar informação. </p>
                       </div>
                    </div>
                            <hr className="border-t border-gray-400 w-full" />
                    <div className="grid grid-cols-[1fr_8fr] gap-4 p-2">
                       <div className="relative font-bold flex items-center justify-center text-3xl">
                        3
                       </div>
                       <div>
                        <h6 className="font-medium text-2xl items-center text-foreground"> Role quando o mestre pedir </h6>
                        <p className="text-gray-400"> 1d20 mais o atributo. O total aparece para todos — quase sempre. </p>
                       </div>
                    </div>
                             <hr className="border-t border-gray-400 w-full" />
                    <div className="grid grid-cols-[1fr_8fr] gap-4 p-2">
                       <div className="relative font-bold flex items-center justify-center text-3xl">
                        4
                       </div>
                       <div>
                        <h6 className="font-medium text-2xl items-center text-foreground"> Aguente as consequências </h6>
                        <p className="text-gray-400"> Vida cai, Clareza sobe. As duas coisas te aproximam do fim por caminhos diferentes. </p>
                       </div>
                    </div>

                </div>
            </div>
        </div>
    );
}