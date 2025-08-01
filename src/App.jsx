import { useEffect, useLayoutEffect, useState } from "react";

const App = () => {
  const colors = [
    "#008B8B",
    "#4B0082",
    "#800000",
    "#228B22",
    "#483D8B",
    "#191970",
    "#556B2F",
    "#8B4513",
    "#2F4F4F"
  ]
  const [response, setResponse] = useState("")
  const [load, setload] = useState(false)
  const [color, setColor] = useState(colors[0])

  const randColor = () => {
    const colorsLength = colors.length
    const n = Math.floor(Math.random() * colorsLength)
    setColor(colors[n])
  }
  const getQuote = async () => {
    try {
      setload(true)
      const res = await fetch("https://my-cors-proxy-sable.vercel.app/api/proxy?url=https://indian-quotes-api.vercel.app/api/quotes/random")
      const data = await res.json()
      if (data?.quote) {
        setload(false)
        setResponse(data)
        randColor()
      }
    } catch (err) {
      console.log(err)
    } finally {
      setload(false)
    }
  }
  useEffect(() => { getQuote() }, [])
  return (<>
    {(!load) ?
      <div style={{ backgroundColor: color }} className={` h-[100vh] w-full flex flex-col justify-center items-center text-white box-border p-16`}>
        <div className="text-3xl font-bold">
          {response.quote}
        </div>
        <div className="flex justify-center font-semibold text-2xl items-center">-
          <img className="size-12 rounded-full mx-3" src={response?.author?.img} alt="" onError={e => {
            e.target.onerror = null
            e.target.src = "author.png"
          }} /> {response?.author?.name} <span className="mx-2"> ({response?.author?.company?.name})</span></div>
      </div> :
      <div className="h-[100vh] w-full flex justify-center items-center"><img src="loader.gif" alt="Loading..." /></div>}
  </>
  )
}
export default App;