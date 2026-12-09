import { useContext } from "react"
import AuthenticationContext from "../store/AuthenticationContext"

function useAuthentication() {
  return useContext(AuthenticationContext)
}

export default useAuthentication
