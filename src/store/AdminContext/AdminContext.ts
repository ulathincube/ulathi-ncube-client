import { createContext } from "react"

interface Admin {
  username: string
  userId: string
}

interface Context {
  admin: Admin | null
  onSetAdmin: (admin: Admin) => void
}

const AdminContext = createContext<Context>({
  admin: null,
  onSetAdmin: () => {},
})

export default AdminContext
