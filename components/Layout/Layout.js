import { useContext } from "react"
import Header from "./Header"
import Footer from "./Footer"

const Layout = ({ children }) => {
  return (
    <div>
      <Header />
      <main className="container mt-4">{children}</main>
      <Footer />
    </div>
  )
}

export default Layout
