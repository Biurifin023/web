import { useState } from "react"
import { useEffect } from "react"
import { createContext } from "react"
import { api } from "../services/api"

type AuthContext = {
    isLoading: boolean
    session: null | UserAPIResponse
    save: (data: UserAPIResponse) => void
    signOut: () => void
}

const LOCAL_STORAGE_KEY = '@refund-2.0:session'

export const AuthContext = createContext({} as AuthContext)

export function AuthProvider({children}: {children: React.ReactNode}){
    
    const [session, setSession] = useState<null | UserAPIResponse>(null)
    
    const [isLoading, setIsLoading] = useState(true)

    function save(data: UserAPIResponse){
        localStorage.setItem(`${LOCAL_STORAGE_KEY}:user`, JSON.stringify(data.user))
        localStorage.setItem(`${LOCAL_STORAGE_KEY}:token`, data.token)

        api.defaults.headers.common['Authorization'] = `Bearer ${data.token}`
        
        setSession(data)  
    }

    function signOut(){
        localStorage.removeItem(`${LOCAL_STORAGE_KEY}:user`)
        localStorage.removeItem(`${LOCAL_STORAGE_KEY}:token`)

        delete api.defaults.headers.common['Authorization']

        setSession(null)
    }

    function loadUser(){
        const user = localStorage.getItem(`${LOCAL_STORAGE_KEY}:user`)
        const token = localStorage.getItem(`${LOCAL_STORAGE_KEY}:token`)

        if(token && user){

            api.defaults.headers.common['Authorization'] = `Bearer ${token}`
            setSession({
                user: JSON.parse(user),
                token,
            })
        }

        setIsLoading(false)
    }

    useEffect(() => {
        loadUser()
    }, [])

    return (
        <AuthContext.Provider value={{session, save, signOut, isLoading}}>
            {children}
        </AuthContext.Provider>
    )
}