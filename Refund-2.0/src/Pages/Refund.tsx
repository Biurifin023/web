import { useState, useEffect } from "react"
import { useNavigate } from "react-router"
import { useParams } from "react-router"
import { z, ZodError } from "zod"
import { api } from "../services/api"
import { AxiosError } from "axios"

import fileSvg from '../assets/file.svg'
import { CATEGORIES, CATEGORIES_KEYS} from "../utils/categories"

import { Upload } from "../components/Upload"
import { Input } from "../components/Input"
import { Select } from "../components/Select"
import { Button } from "../components/Button"

const refundSchema = z.object({
      name: z.string().min(3, { message: "Nome é obrigatório" }),
      category: z.string().min(1, { message: "Categoria é obrigatória" }),
      amount: z.coerce.number({ message: "Valor é obrigatório" }).positive({ message: "Valor deve ser maior que 0" }),

})

export function Refund() {
    const [name, setName] = useState('')
    const [amount, setAmount] = useState('')
    const [category, setCategory] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [filename, setFilename] = useState<File | null>(null)
    const [fileUrl, setFileUrl] = useState<string | null>(null)

    const navigate = useNavigate()
    const params = useParams<{id: string}>()

    async function onSubmit(e: React.FormEvent) {
      e.preventDefault()
      if(params.id) {
            return navigate(-1)
      }

      try {
            setIsLoading(true)

            if(!filename) {
                  return alert('Arquivo é obrigatório')
            }
            
            const fileUploadForm = new FormData()
            fileUploadForm.append('file', filename)
            
            const response = await api.post('/uploads', fileUploadForm)

            const data = refundSchema.parse({ name, 
            amount: Number(amount.replace(',','.')), 
            category })

            await api.post('/refunds', {...data, filename: response.data.filename,
              
            })

           navigate('/confirm', { state: {fromSubmit: true}})

      } catch (error) {
            console.log(error)

            if(error instanceof ZodError) {
                  return alert(error.issues[0].message)
            }

            if(error instanceof AxiosError) {
                  return alert(error.response?.data.message)
            }


            alert('Erro ao enviar solicitação')
      } finally {
            setIsLoading(false)
      }
    }

    async function fetchRefund(id: string) {
        try {
            const response = await api.get<RefundAPIResponse>(`/refunds/${id}`)

            setName(response.data.name)
            setAmount(response.data.amount.toString())
            setCategory(response.data.category)
            setFileUrl(`http://localhost:3333/uploads/${response.data.filename}`)

        } catch (error) {
            console.error(error)

            if(error instanceof AxiosError) {
                  return alert(error.response?.data.message)
            }

            alert('Erro ao buscar solicitação')
      }       
        }
      
      useEffect(() => {
        if(params.id) {
            fetchRefund(params.id)
        }
      }, [params.id])

    return(
    <form onSubmit={onSubmit} className="bg-gray-500 w-full rounded-xl flex flex-col p-10 gap-6 lg:min-w-[512px]">
          <header>
             <h1 className="text-xl font-bold text-gray-100">Solicitação reembolso</h1>

             <p className="text-sm text-gray-200 mt-2 mb-4">Dados da despesa para solicitar reembolso</p>
          </header>

          <Input 
          required 
          legend='Nome da solicitação'
          value={name}
          onChange={(e) => setName(e.target.value)}
          disabled={!!params.id}
          />

          <div className="flex gap-4">
            <Select required legend='Categoria' value={category} onChange={(e) => setCategory(e.target.value)}
                  disabled={!!params.id}>

                  {CATEGORIES_KEYS.map((category) => (
                        <option key={category} value={category}>{CATEGORIES[category].name}</option>
                  ))}
            </Select>

            <Input 
            required 
            legend='Valor da despesa'
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            disabled={!!params.id}
            />
          </div>

          {
            (params.id && fileUrl) ? (
                  <a href="#" target="blank" className="flex items-center justify-center my-6 gap-2 text-sm font-semibold text-green-100 hover:underline">
                        <img src={fileSvg} alt="Comprovante" className="w-6 h-6" />
                        Abrir comprovante
                  </a>
            ) : (
                  <Upload 
                  filename={filename && filename.name} 
                  onChange={(e) => e.target.files && setFilename(e.target.files?.[0])}
                  disabled={!!params.id}
                  />
            )
          }

          <Button 
          type='submit'
          isLoading={isLoading}
          >
            {params.id ? 'Voltar' : 'Enviar'}
          </Button>
    </form>
  )
 }