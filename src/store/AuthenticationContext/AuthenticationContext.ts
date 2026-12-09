import { createContext } from "react"

type Context = { token: string | null; onSetToken: (token: string) => void }

const AuthenticationContext = createContext<Context>({
  token: null,
  onSetToken: () => {},
})

export default AuthenticationContext
