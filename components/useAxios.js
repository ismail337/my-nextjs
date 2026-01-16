import axiosInstance from "../pages/api/axios"
import { useEffect, useState } from "react"

const useAxios = (config, option = { manual: false }) => {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const execute = async (overrideConfig = {}) => {
    setLoading(true)
    setError(null)
    try {
      const response = await axiosInstance({ ...config, ...overrideConfig })
      setData(response.data)
    } catch (err) {
      setError(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (!option.manual) {
      execute()
    }
  }, [])

  return { data, loading, error }
}

export default useAxios
