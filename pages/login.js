import Layout from "../components/Layout/Layout"
import Head from "next/head"

const Login = () => {
  return (
    <>
      <Head>
        <title>Login</title>
      </Head>
      <div>
        <h1 className="text-danger">Login Page</h1>
        <button className="btn btn-primary mt-3">Login</button>
      </div>
    </>
  )
}

Login.getLayout = (page) => {
  return <>{page}</>
  // return <Layout>{page}</Layout>
}

export default Login
