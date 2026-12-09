import styles from "./FormPost.module.css"

function FormPost() {
  return (
    <article className={styles.wrapper}>
      <section className={styles.description}>
        <h3 className={styles.heading}>Create a new Post</h3>
      </section>
      <form className={styles.form}>
        <div className={styles.group}>
          <label className={styles.label} htmlFor="title">
            Title
          </label>
          <input
            type="text"
            className={styles.field}
            id="title"
            placeholder="You can start now!"
          />
        </div>
        <div className={styles.group}>
          <label className={styles.label} htmlFor="post">
            Post
          </label>
          <textarea
            className={`${styles.field} ${styles.new}`}
            id="post"
            placeholder="The quick brown fox jumped over the lazy dog."
          ></textarea>
        </div>
        <div className={`${styles.group} ${styles.action}`}>
          <button className={styles.post}>
            <span className={styles.text}>Post</span>
            <span className={styles.container}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className={styles.icon}
              >
                <polyline points="13 17 18 12 13 7"></polyline>
                <polyline points="6 17 11 12 6 7"></polyline>
              </svg>
            </span>
          </button>
        </div>
      </form>
    </article>
  )
}

export default FormPost
