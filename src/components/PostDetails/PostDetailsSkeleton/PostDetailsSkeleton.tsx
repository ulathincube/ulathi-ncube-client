import styles from "./PostDetailsSkeleton.module.css"

function PostDetailsSkeleton() {
  return (
    <article className={styles.skeleton}>
      <section className={styles.title}></section>
      <section className={styles.body}></section>
    </article>
  )
}

export default PostDetailsSkeleton
