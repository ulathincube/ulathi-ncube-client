import api from "../utils/axios"

interface User {
  firstname: string
  lastname: string
  username: string
}

interface Article {
  id: string
  slug: string
  title: string
  body: string
  published: boolean
  likes: number
  created: string
  updated: string
  author: User
}

interface Response {
  data: Article[]
  error: null | Error
  message: string
}

interface GetArticleResponse {
  data: Article
  error: null | Error
  message: string
}

interface CreateArticleObject {
  title: string
  body: string
  authorId: string
  slug: string
}

interface CreateArticleResponse {
  data: string
  error: null | Error
  message: string
}

export async function getAllArticles(): Promise<Response> {
  const response = await api.get("/articles")
  return response.data
}

export async function createArticle(
  article: CreateArticleObject
): Promise<CreateArticleResponse> {
  const response = await api.post("/articles", article)
  return response.data
}

export async function getArticleBySlug(
  slug: string
): Promise<GetArticleResponse> {
  const response = await api.get(`/articles/slug/${slug}`)
  return response.data
}
