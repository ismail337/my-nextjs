import useAxios from "../../components/useAxios"
const BlogList = () => {
  const { data, loading, error } = useAxios({
    url: "/blogs",
    method: "GET",
  })
  return (
    <div className="blog_list">
      <h1>Blog List Page</h1>
      <ul>
        {loading && <li>Loading...</li>}
        {error && <li>Error: {error.message}</li>}
        {data && data.map((blog) => <li key={blog.id}>{blog.title}</li>)}
      </ul>
    </div>
  )
}

export default BlogList
