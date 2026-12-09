import styles from "./FormLogin.module.css"
import { loginUser } from "../../services/user"

function FormLogin() {
  return (
    <article className={styles.wrapper}>
      <section className={styles.description}>
        <h3 className={styles.heading}>Admin Auth</h3>
      </section>
      <form className={styles.form}>
        <div className={styles.group}>
          <label className={styles.label} htmlFor="email">
            Email Address
          </label>
          <input className={styles.field} type="email" id="email" />
        </div>
        <div className={styles.group}>
          <label className={styles.label} htmlFor="password">
            Password
          </label>
          <input className={styles.field} type="password" id="password" />
        </div>
        <div className={`${styles.group} ${styles.action}`}>
          <button className={styles.login}>Login</button>
        </div>
      </form>
    </article>
  )
}

export default FormLogin
