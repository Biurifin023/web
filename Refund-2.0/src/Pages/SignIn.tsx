import { useActionState } from "react";
import { Input } from "../components/Input";
import { Button } from "../components/Button";
import { z, ZodError } from "zod";
import { AxiosError } from "axios";

import { api } from "../services/api";
import { useAuth } from "../hooks/useAuth";

const signInSchema = z.object({
    email: z.string().email({ message: "E-mail inválido" }),
    password: z.string().trim().min(1, { message: "A senha deve ter pelo menos 6 dígitos" }),
})

export function SignIn() {
    const [state, formAction, isLoading] = useActionState(signIn, null)

    const auth = useAuth()

    async function signIn(_: any, formData: FormData){
       try { const data = signInSchema.parse({
            email: formData.get('email'),
            password: formData.get('password'),
        })

        const response = await api.post('/sessions', data)

        auth.save(response.data)
        
        } catch (error) {
            console.log(error)

            if(error instanceof ZodError) {
                return { message: error.issues[0].message }
            }

            if(error instanceof AxiosError) {
                return { message: error.response?.data.message }
            }

            return { message: 'Erro ao fazer login' }
        }
    }

    return (
        <form action={formAction} className="w-full flex flex-col gap-4">
          <Input 
          required 
          legend="E-mail" 
          placeholder="Digite seu e-mail" type="email" 
          name="email" />

          <Input 
          required 
          legend="Senha" 
          placeholder="Digite sua senha" type="password" 
          name="password" />

          <p className="text-sm text-red-600 text-center my-4 font-medium">
            {state?.message}
          </p>

          <Button type="submit" isLoading={isLoading}>Entrar</Button>

          <a href="/signup" className="text-sm font-semibold text-gray-100 mt-10 mb-4 text-center hover:text-green-800 transition ease-linear">Criar conta</a>
        </form>
    )
}