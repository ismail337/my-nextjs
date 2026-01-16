import React from "react"
import Head from "next/head"
const About = () => {
  return (
    <>
      <Head>
        <title>About Us | My App</title>
        <meta name="title" content="About Us | My App" />
        <meta
          name="description"
          content="Learn more about My App, our mission, vision, and the team behind it."
        />
        <meta property="og:title" content="About Us | My App" />
        <meta
          property="og:description"
          content="Learn more about My App, our mission, vision, and the team behind it."
        />
        <meta
          property="og:image"
          content="https://www.myapp.com/og-image.jpg"
        />
        <meta property="twitter:title" content="About Us | My App" />
        <meta
          property="twitter:description"
          content="Learn more about My App, our mission, vision, and the team behind it."
        />
        <meta
          property="twitter:image"
          content="https://www.myapp.com/og-image.jpg"
        />
      </Head>
      <h1 className="text-primary">Bootstrap with Next.js 12</h1>
      <button className="btn btn-success mt-3">Click Me</button>
    </>
  )
}

export default About
