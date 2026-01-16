import Link from "next/link"
import { useRouter } from "next/router"
import { useContext } from "react"

import { ThemeContext } from "../ThemeContext"

import { translations } from "../../utils/translations"

import Image from "next/image"

const Header = () => {
  const router = useRouter()

  const isActive = (path) => router.pathname === path

  const { isDarkMode, toggleDarkMode, language, changeLanguage } =
    useContext(ThemeContext)

  const t = translations[language] || translations["en"]

  return (
    <header className="bg-white container-fluid bg-body-tertiary">
      <nav
        className="container navbar navbar-expand-lg bg-body-tertiary rounded"
        aria-label="Eleventh navbar example"
      >
        <div className="container-fluid">
          <a className="navbar-brand" href="#">
            <Image
              src="/logo.png"
              alt="Logo"
              width={60}
              height={50}
              style={{ objectFit: "cover" }}
            />
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarsExample09"
            aria-controls="navbarsExample09"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarsExample09">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <Link
                  className={isActive("/") ? "nav-link active" : "nav-link"}
                  aria-current="page"
                  href="/"
                >
                  {t.home}
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className={isActive("/blog") ? "nav-link active" : "nav-link"}
                  href="/blogs"
                >
                  {t.blog}
                </Link>
              </li>
              <li className="nav-item">
                <Link
                  className={
                    isActive("/about") ? "nav-link active" : "nav-link"
                  }
                  href="/about"
                >
                  {t.about}
                </Link>
              </li>
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  {language === "en" ? t.english : t.bangla}
                </a>
                <ul className="dropdown-menu  mx-0 shadow w-220px">
                  <li>
                    <a
                      className="dropdown-item"
                      href="javascript:void(0)"
                      onClick={(e) => {
                        e.preventDefault()
                        changeLanguage("en")
                      }}
                    >
                      {t.english}
                    </a>
                  </li>
                  <li>
                    <a
                      className="dropdown-item"
                      href="javascript:void(0)"
                      onClick={(e) => {
                        e.preventDefault()
                        changeLanguage("bn")
                      }}
                    >
                      {t.bangla}
                    </a>
                  </li>
                </ul>
              </li>
            </ul>
            <form role="search">
              <input
                className="form-control"
                type="search"
                placeholder="Search"
                aria-label="Search"
              />
            </form>
            <div className="form-check form-switch ms-3">
              <input
                className="form-check-input"
                type="checkbox"
                role="switch"
                id="flexSwitchCheckDefault"
                onClick={toggleDarkMode}
              />
              <label
                className="form-check-label"
                htmlFor="flexSwitchCheckDefault"
              >
                {isDarkMode === "true" ? t.drak : t.light}
              </label>
            </div>
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Header
