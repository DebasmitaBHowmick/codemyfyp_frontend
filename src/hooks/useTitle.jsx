import { useEffect } from "react"

function useTitle(title) {
  return (
    useEffect(() => {
       document.title = `${title} - ShaadiBio`
     }, [title])
  )
}

export default useTitle