import Image from "next/image";

export function Personagens() {
    return (
        <div className="p-4 sm:p-6 md:p-10">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-2">
            <h3> 02 · OS PERSONAGENS </h3>
            <hr className="border-t border-gray-400 w-full sm:w-[89%] sm:ml-4"/>
            </div>

            <p className="dark:text-gray-300 p-3"> Nove pessoas comuns, nenhuma treinada para isso. Você joga uma delas até ela morrer, <br /> desistir ou entender demais. </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3 p-4">

                <div className="grid grid-cols-1 sm:grid-cols-2 border">
                    <div className="relative w-full h-56 sm:h-64">
                    <Image src="/clerigo.jpg" alt="Hero Image" fill sizes="(max-width: 640px) 100vw, 220px" className="object-cover"/>
                    </div>
                    <div className="flex flex-col justify-center items-start p-4">
                    <h5 className="font-semibold"> Thorne </h5>
                    <h6 className="text-lg text-gray-600"> Clérigo Silenciado </h6>
                    <p className="text-gray-400 text-"> Um padre que passou por uma crise espiritual após uma visão proibida. Busca sentido na verdade velada. </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 border">
                    <div className="relative w-full h-56 sm:h-64">
                    <Image src="/Pintor.jpg" alt="Hero Image" fill sizes="(max-width: 640px) 100vw, 220px" className="object-cover"/>
                    </div>
                    <div className="flex flex-col justify-center items-start p-4">
                    <h5 className="font-semibold"> Kael </h5>
                    <h6 className="text-lg text-gray-600"> Pintor Obcecado </h6>
                    <p className="text-gray-400 text-"> Um pintor, cujas obras começaram a retratar imagens que ele nunca viu... ou que ainda não aconteceram. </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 border">
                    <div className="relative w-full h-56 sm:h-64">
                    <Image src="/veterana.jpg" alt="Hero Image" fill sizes="(max-width: 640px) 100vw, 220px" className="object-cover"/>
                    </div>
                    <div className="flex flex-col justify-center items-start p-4">
                    <h5 className="font-semibold"> Mira </h5>
                    <h6 className="text-lg text-gray-600"> Veterana de Guerra </h6>
                    <p className="text-gray-400 text-"> Uma sobrevivente de conflitos esquecidos. Trouxe cicatrizes... e algo mais, algo que veio com ela. </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 border">
                    <div className="relative w-full h-56 sm:h-64">
                    <Image src="/medica.jpg" alt="Hero Image" fill sizes="(max-width: 640px) 100vw, 220px" className="object-cover"/>
                    </div>
                    <div className="flex flex-col justify-center items-start p-4">
                    <h5 className="font-semibold"> Artemis </h5>
                    <h6 className="text-lg text-gray-600"> Médica de Emergência </h6>
                    <p className="text-gray-400 text-"> Uma médica, que viu pacientes morrerem de `causas impossíveis`. Esta decidida a entender, algo que não deveria. </p>
                    </div>
                </div>  

                 <div className="grid grid-cols-1 sm:grid-cols-2 border">
                    <div className="relative w-full h-56 sm:h-64">
                    <Image src="/ex-criminoso.jpg" alt="Hero Image" fill sizes="(max-width: 640px) 100vw, 220px" className="object-cover"/>
                    </div>
                    <div className="flex flex-col justify-center items-start p-4">
                    <h5 className="font-semibold">  Ronan </h5>
                    <h6 className="text-lg text-gray-600"> Ex-Criminoso </h6>
                    <p className="text-gray-400 text-"> Um contrabandista ilegal, envolvido em um crime `errado` que lhe revelou um lado oculto do mundo. </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 border">
                    <div className="relative w-full h-56 sm:h-64">
                    <Image src="/historiador.jpg" alt="Hero Image" fill sizes="(max-width: 640px) 100vw, 220px" className="object-cover"/>
                    </div>
                    <div className="flex flex-col justify-center items-start p-4">
                    <h5 className="font-semibold"> Cain </h5>
                    <h6 className="text-lg text-gray-600"> Historiador/<br/>Bibliotecario </h6>
                    <p className="text-gray-400 text-"> Um estudioso, pesquisador, historiador e bibliotecario com acesso a registros antigos, muitos dos quais deveriam ter sido destruídos. </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 border">
                    <div className="relative w-full h-56 sm:h-64">
                    <Image src="/detetive2.jpg" alt="Hero Image" fill sizes="(max-width: 640px) 100vw, 220px" className="object-cover"/>
                    </div>
                    <div className="flex flex-col justify-center items-start p-4">
                    <h5 className="font-semibold"> Robert </h5>
                    <h6 className="text-lg text-gray-600"> Detetive Civil </h6>
                    <p className="text-gray-400 text-"> Um investigador particular, que se meteu em casos grandes demais para seu próprio bem. </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 border">
                    <div className="relative w-full h-56 sm:h-64">
                    <Image src="/jornalista.jpg" alt="Hero Image" fill sizes="(max-width: 640px) 100vw, 220px" className="object-cover"/>
                    </div>
                    <div className="flex flex-col justify-center items-start p-4">
                    <h5 className="font-semibold"> Diana </h5>
                    <h6 className="text-lg text-gray-600"> Jornalista de Campo </h6>
                    <p className="text-gray-400 text-"> Repórter investigativa, documentarista e radialista. Vai onde ninguém quer ir e faz perguntas que não deveriam ser feitas. </p>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 border">
                    <div className="relative w-full h-56 sm:h-64">
                    <Image src="/operadora-paranormal.jpg" alt="Hero Image" fill sizes="(max-width: 640px) 100vw, 220px" className="object-cover"/>
                    </div>
                    <div className="flex flex-col justify-center items-start p-4">
                    <h5 className="font-semibold"> Lyra </h5>
                    <h6 className="text-lg text-gray-600"> Operadora Paranormal </h6>
                    <p className="text-gray-400 text-"> Uma `profissional do estranho`- caçadora de fantasmas, técnica em fenômenos inexplicáveis, e uma charlatona que descobriu que tudo era real. </p>
                    </div>
                </div>
                

            </div>

  
        </div>
    );
}