import styles from "./AdminData.module.css"
import FormLogin from "../FormLogin"
import FormPost from "../FormPost"
import useAuthentication from "../../hooks/useAuthentication"

function AdminData() {
  const { token } = useAuthentication()

  return (
    <section className={styles.wrapper}>
      {!token ? <FormLogin /> : <FormPost />}
    </section>
  )
}

export default AdminData
