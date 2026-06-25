import { Navigate, useLocation } from "react-router"

export function Confirm() {
    const location = useLocation()

    if(!location.state?.fromSubmit) {
        return <Navigate to="/" />
    }

    return (
        <div className="bg-gray-500 lg:w-{512px] rounded-xl flex flex-col items-center p-10 gap-6">
            <h1 className="text-2xl font-bold text-center text-green-100">Solicitação enviada com sucesso!</h1>

            <img src='./src/assets/ok.svg' alt="OK"className="w-28"/>

            <p className="text-sm text-gray-200 text-center">Sua solicitação foi enviada com sucesso. Em breve, iremos analisar e processar sua solicitação.</p>

            <a href="/" className="w-full p-3 text-center bg-green-100 rounded-lg text-white hover:bg-green-200 transition-ease-linear">Nova solicitação</a>
        </div>
    )
}