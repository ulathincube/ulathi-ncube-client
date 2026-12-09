import styles from "./FormLogin.module.css"
import { loginUser } from "../../services/user"
import { useState } from "react"
import { useMutation } from "@tanstack/react-query"
import useAuthentication from "../../hooks/useAuthentication"
import useAdmin from "../../hooks/useAdmin"

interface Data {
  token: string
  username: string
  userId: string
}

interface User {
  username: string
  userId: string
}

type Admin = User | null

interface ResponseObject {
  data: Data
  error: Error | null
  message: string
}

function FormLogin() {
  const [email, setEmail] = useState<string>("")
  const [password, setPassword] = useState<string>("")
  const { onSetToken } = useAuthentication()
  const { onSetAdmin } = useAdmin()

  const { mutate } = useMutation({
    mutationFn: () => loginUser(email, password),
    onSuccess: (dataObject: ResponseObject) => {
      onSetToken(dataObject.data.token)
      const user: Admin = {
        username: dataObject.data.username,
        userId: dataObject.data.userId,
      }
      onSetAdmin(user)
    },
  })

  const onEmailChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(event.target.value)
  }

  const onPasswordChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(event.target.value)
  }

  const onFormSubmit = (event: React.SubmitEvent) => {
    event.preventDefault()
    mutate()
  }
  return (
    <article className={styles.wrapper}>
      <section className={styles.description}>
        <h3 className={styles.heading}>Admin Auth</h3>
      </section>
      <form onSubmit={onFormSubmit} className={styles.form}>
        <div className={styles.group}>
          <label className={styles.label} htmlFor="email">
            Email Address
          </label>
          <input
            className={styles.field}
            type="email"
            id="email"
            value={email}
            onChange={onEmailChange}
          />
        </div>
        <div className={styles.group}>
          <label className={styles.label} htmlFor="password">
            Password
          </label>
          <input
            className={styles.field}
            type="password"
            id="password"
            value={password}
            onChange={onPasswordChange}
          />
        </div>
        <div className={`${styles.group} ${styles.action}`}>
          <button className={styles.login}>Login</button>
        </div>
      </form>
    </article>
  )
}

export default FormLogin
