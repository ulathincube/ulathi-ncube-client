import styles from "./PostDetails.module.css"
import { useParams } from "react-router"
import { useQuery } from "@tanstack/react-query"
import Error from "../Error"
import PostDetailsSkeleton from "./PostDetailsSkeleton"

function PostDetails() {
  const { slug } = useParams()
  const { isError, isPending, data } = useQuery({
    queryKey: ["blog", slug],
    queryFn: () => {},
  })

  if (isError) return <Error />
  if (isPending) return <PostDetailsSkeleton />

  console.log({ data })

  return (
    <article className={styles.wrapper}>
      <section className={styles.details}>
        <h1 className={styles.heading}>Title</h1>
      </section>
      <section className={styles.post}>
        <p className={styles.body}>Body</p>
      </section>
    </article>
  )
}

export default PostDetails
