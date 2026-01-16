import "../styles/globals.css"
import "../styles/custom.css"
import "bootstrap/dist/css/bootstrap.min.css"
import Layout from "../components/Layout/Layout"
import Head from "next/head"
import { ThemeProvider } from "../components/ThemeContext"

import { use, useEffect } from "react"

function TestApp({ Component, pageProps }) {
  useEffect(() => {
    import("bootstrap/dist/js/bootstrap.bundle.min.js")
  }, [])
  const getLayout =
    Component.getLayout ||
    ((page) => (
      <ThemeProvider>
        <Layout>{page}</Layout>
      </ThemeProvider>
    ))
  return (
    <>
      <Head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      {getLayout(<Component {...pageProps} />)}
    </>
  )
}
export default TestApp
