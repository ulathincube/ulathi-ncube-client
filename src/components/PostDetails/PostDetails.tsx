import styles from "./PostDetails.module.css"
import { useParams } from "react-router"
import { useQuery } from "@tanstack/react-query"
import Error from "../Error"
import PostDetailsSkeleton from "./PostDetailsSkeleton"
import { getArticleBySlug } from "../../services/article"

function PostDetails() {
  const { slug } = useParams()
  const { isError, isPending, data } = useQuery({
    queryKey: ["blog", slug],
    queryFn: () => getArticleBySlug(slug!),
  })

  if (isError) return <Error />
  if (isPending) return <PostDetailsSkeleton />

  return (
    <article className={styles.wrapper}>
      <section className={styles.details}>
        <h1 className={styles.heading}>{data.data.title}</h1>
      </section>
      <section className={styles.post}>
        <p className={styles.body}>{data.data.body}</p>
      </section>
    </article>
  )
}

export default PostDetails
