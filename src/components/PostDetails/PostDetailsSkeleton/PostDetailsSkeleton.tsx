import styles from "./PostDetailsSkeleton.module.css"

function PostDetailsSkeleton() {
  return (
    <article className={styles.skeleton}>
      <section className={styles.title}>
        <h1>Title</h1>
      </section>
      <section className={styles.body}>
        <p>Body</p>
      </section>
    </article>
  )
}

export default PostDetailsSkeleton
