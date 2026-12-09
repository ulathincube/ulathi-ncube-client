import { useContext } from "react"
import AdminContext from "../store/AdminContext"

function useAdmin() {
  return useContext(AdminContext)
}

export default useAdmin
