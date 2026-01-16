import { createContext, useState, useEffect } from "react"

export const ThemeContext = createContext()
export const ThemeProvider = ({ children }) => {
  const [isDarkMode, setIsDarkMode] = useState(false)

  const [language, setLanguage] = useState("en")

  const toggleDarkMode = () => {
    if (isDarkMode === "false") {
      setIsDarkMode("true")
    } else {
      setIsDarkMode("false")
    }
  }

  const changeLanguage = (lang) => {
    setLanguage(lang)
  }

  useEffect(() => {
    const savedTheme = localStorage.getItem("isDarkMode")
    const saveLanguage = localStorage.getItem("language")
    if (saveLanguage !== null) {
      setLanguage(saveLanguage)
    }

    if (savedTheme !== null) {
      setIsDarkMode(savedTheme)
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("isDarkMode", isDarkMode)
    localStorage.setItem("language", language)
    document.body.dataset.bsTheme = isDarkMode === "true" ? "dark" : "light"
    console.log("hello")
  }, [isDarkMode, language])

  return (
    <ThemeContext.Provider
      value={{ isDarkMode, toggleDarkMode, language, changeLanguage }}
    >
      {children}
    </ThemeContext.Provider>
  )
}
