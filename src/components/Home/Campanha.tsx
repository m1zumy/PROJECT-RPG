export function Campanha() {
    return (
        <div className="p-4 sm:p-6 md:p-10">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
            <h3> 01 · A CAMPANHA </h3>
            <hr className="border-t border-gray-400 w-full sm:w-[90%] sm:ml-4"/>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 border dark:border-[#232323] p-4 mt-4 pb-10">
                <div>
                    <h4 className="text-red-600 p-4 text-1xl">UM MESTRE</h4>
                    <h5 className="dark:text-white p-4 text-3xl"> Alguém decide, e não é um algoritmo </h5>
                    <p className="dark:text-gray-300 ml-4">O mestre libera cada cena na hora, responde ao que a mesa faz e guarda o que ninguém deveria ter perguntado.</p>
                </div>
                <div>
                    <h4 className="text-red-600 p-4 text-1xl">CLAREZA </h4>
                    <h5 className="dark:text-white p-4 text-3xl"> Entender é o preço, não o prêmio </h5>
                    <p className="dark:text-gray-300 ml-4">Sanidade invertida: quanto mais o seu Caçador compreende, mais o mundo se lembra dele. Ninguém termina a campanha confuso.</p>
                </div>
                <div>
                    <h4 className="text-red-600 p-4 text-1xl">AO VIVO</h4>
                    <h5 className="dark:text-white p-4 text-3xl"> Sem repetição, sem retorno </h5>
                    <p className="dark:text-gray-300 ml-4">A sessão acontece uma vez. Rolagens ficam no log, mortes ficam na ficha, e a cena seguinte já leva isso em conta.</p>
                </div>
            </div>
        </div>
    );
}