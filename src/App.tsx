import { BrowserRouter as Router, Routes, Route } from "react-router"
import Home from "./pages/Home"
import Blog from "./pages/Blog"
import Portfolio from "./pages/Portfolio"
import Admin from "./pages/Admin"
import NotFound from "./pages/NotFound"
import Contact from "./pages/Contact"
import About from "./pages/About"
import Toast from "./components/Toast"
import ToastContext from "./store/ToastContext"
import AdminContext from "./store/AdminContext"
import AuthenticationContext from "./store/AuthenticationContext"
import { useState, useEffect } from "react"

const TIMEOUT = 3000

interface User {
  username: string
  userId: string
}

type Admin = User | null

function App() {
  const [toastMessage, setToastMessage] = useState<string>("")
  const [token, setToken] = useState<string>("")
  const [admin, setAdmin] = useState<Admin>(null)

  const onSetToken = (newToken: string) => {
    setToken(newToken)
  }

  useEffect(() => {
    const runEffect = () => {
      const token = window.localStorage.getItem("token")
      if (!token) return
      onSetToken(token)
    }
    runEffect()
  }, [])

  useEffect(() => {
    window.localStorage.setItem("token", token)
  }, [token])

  const onSetMessage = (newMessage: string) => {
    setToastMessage(newMessage)
    // clear it after TIMEOUT seconds.
    setTimeout(() => {
      setToastMessage("")
    }, TIMEOUT)
  }

  const onSetAdmin = (newAdmin: Admin) => {
    setAdmin(newAdmin)
  }

  return (
    <Router>
      <AuthenticationContext value={{ token, onSetToken }}>
        <AdminContext value={{ admin, onSetAdmin }}>
          <ToastContext value={{ message: toastMessage, onSetMessage }}>
            {!!toastMessage && <Toast />}
            <Routes>
              <Route index element={<Home />} />
              <Route path="about" element={<About />} />
              <Route path="admin" element={<Admin />} />
              <Route path="blog" element={<Blog />} />
              <Route path="contact" element={<Contact />} />
              <Route path="portfolio" element={<Portfolio />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </ToastContext>
        </AdminContext>
      </AuthenticationContext>
    </Router>
  )
}

export default App
