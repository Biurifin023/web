export function NotFound() {
    return (
        <div className="flex items-center justify-center h-screen w-screen ">
            <div className="flex flex-col">
                
                <h1 className="text-2xl font-bold text-gray-100 mb-10">Ops! Página não encontrada :/</h1>
               
                <a href="/" className="text-sm font-semibold mt-10 mb-4 text-green-800 transition ease-linear hover:text-green-200" >Voltar para a página inicial</a>
            </div>
        </div>
    )
}