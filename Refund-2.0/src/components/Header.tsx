import logoSvg from '../assets/logo.svg'
import logoutSvg from '../assets/logout.svg'
import { useAuth } from '../hooks/useAuth'

export function Header() {
    const { session, signOut } = useAuth()

    return (
        <header className='w-full flex justify-between'>
            <img src={logoSvg} alt="logo" />

          <div className='flex items-center gap-3'>
            <span className='text-sm font-semibold text-gray-200'>Olá, {session?.user.name}</span>
            <img
              src={logoutSvg}
              alt="logout"
              onClick={signOut}
              className='my-8 cursor-pointer hover:opacity-80 transition ease-linear'
            />
          </div>

        </header>
    )
}