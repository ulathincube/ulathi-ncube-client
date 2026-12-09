import styles from "./AdminData.module.css"
import FormLogin from "../FormLogin"
import FormPost from "../FormPost"

function AdminData() {
  return (
    <section className={styles.wrapper}>
      <FormLogin />
      <FormPost />
    </section>
  )
}

export default AdminData
