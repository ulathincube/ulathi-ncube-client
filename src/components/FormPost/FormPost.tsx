import styles from "./FormPost.module.css"
import { useState } from "react"
import { useMutation } from "@tanstack/react-query"
import { createArticle } from "../../services/article"
import useAdmin from "../../hooks/useAdmin"
import useToastMessage from "../../hooks/useToastMessage"

function FormPost() {
  const [title, setTitle] = useState<string>("")
  const [post, setPost] = useState<string>("")
  const [slug, setSlug] = useState<string>("")
  const { admin } = useAdmin()
  const { onSetMessage } = useToastMessage()

  const { mutate } = useMutation({
    mutationFn: () =>
      createArticle({ title, body: post, authorId: admin!.userId, slug }),
    onSuccess: () => {
      setTitle("")
      setPost("")
      onSetMessage("Post created")
    },
  })

  const onTitleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(event.target.value)
  }

  const onPostChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setPost(event.target.value)
  }

  const onSlugChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setSlug(event.target.value)
  }

  const onFormSubmit = (event: React.SubmitEvent) => {
    event.preventDefault()
    mutate()
    console.log("submitting")
  }

  return (
    <article className={styles.wrapper}>
      <section className={styles.description}>
        <h3 className={styles.heading}>Create a new Post</h3>
      </section>
      <form onSubmit={onFormSubmit} className={styles.form}>
        <div className={styles.group}>
          <label className={styles.label} htmlFor="title">
            Title
          </label>
          <input
            type="text"
            className={styles.field}
            id="title"
            placeholder="You can start now!"
            value={title}
            onChange={onTitleChange}
          />
        </div>
        <div className={styles.group}>
          <label className={styles.label} htmlFor="slug">
            Slug
          </label>
          <input
            type="text"
            className={styles.field}
            id="slug"
            placeholder="you-can-start-now"
            value={slug}
            onChange={onSlugChange}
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
            value={post}
            onChange={onPostChange}
          ></textarea>
        </div>
        <div className={`${styles.group} ${styles.action}`}>
          <button type="submit" className={styles.post}>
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
