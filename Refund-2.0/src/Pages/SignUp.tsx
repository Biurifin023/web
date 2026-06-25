import { useState } from "react";
import { z, ZodError } from "zod";
import { AxiosError } from "axios";
import { useNavigate } from "react-router";

import { api } from "../services/api";

import { Input } from "../components/Input";
import { Button } from "../components/Button";

const signUpSchema = z.object({
  name: z.string().trim().min(1, { message: "Nome é obrigatório" }),
  email: z.string().email({ message: "E-mail inválido" }),
  password: z.string().min(6, { message: "A senha deve ter pelo menos 6 dígitos" }),
  confirmPassword: z.string().min(6, { message: "Confirme a senha" }),
}).refine((data) => data.password === data.confirmPassword, {
  message: "As senhas não coincidem",
  path: ["confirmPassword"],
})

export function SignUp() {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [isLoading, setIsLoading] = useState(false)

    const navigate = useNavigate()

    async function onSubmit(e: React.FormEvent){

        e.preventDefault();

        try {
          setIsLoading(true)

          const data = signUpSchema.parse({ name, 
          email, 
          password,
          confirmPassword })

          await api.post("/users", data)

          if(confirm('Usuário cadastrado com sucesso! Você será redirecionado para a página de login.')){
            navigate('/')
          }

        } catch (error) {
          console.log(error)

          if(error instanceof ZodError) {
            return alert(error.issues[0].message)
          }

          if(error instanceof AxiosError) {
            return alert(error.response?.data.message)
          }
          
        } finally {
          setIsLoading(false)
        }
    }

    return (
        <form onSubmit={onSubmit} className="w-full flex flex-col gap-4">
        <Input 
          required 
          legend="E-mail" 
          placeholder="Digite seu e-mail" type="email" 
          onChange={(e) => setEmail(e.target.value)}/>

        <Input 
          required 
          legend="Nome" 
          placeholder="Digite seu nome" type="text" 
          onChange={(e) => setName(e.target.value)}/>

        <Input 
          required 
          legend="Senha" 
          placeholder="Digite sua senha" type="password" 
          onChange={(e) => setPassword(e.target.value)}/>

        <Input 
          required 
          legend="Confirmar Senha" 
          placeholder="Digite sua senha" type="password" 
          onChange={(e) => setConfirmPassword(e.target.value)}/>


          <Button type="submit" isLoading={isLoading}>Cadastrar</Button>

          <a href="/" className="text-sm font-semibold text-gray-100 mt-10 mb-4 text-center hover:text-green-800 transition ease-linear">Ja tenho uma conta</a>
        </form>
    )
}