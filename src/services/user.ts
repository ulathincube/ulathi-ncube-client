import api from "../utils/axios"

interface Data {
  token: string
  username: string
  userId: string
}

interface ResponseObject {
  data: Data
  error: Error | null
  message: string
}

export async function loginUser(
  email: string,
  password: string
): Promise<ResponseObject> {
  const response = await api.post("/users/login", { email, password })
  return response.data
}
