import React, { useEffect, useState } from 'react'
import { DataProvide } from '../Components/API/Index'
import Card from './Card'

function Home() {
  const [data, setData] = useState([])

  useEffect(() => {
    DataProvide()
      .then((res) => {
        console.log(res)              // log the full API response
        setData(res.data.memes)       // update state with memes array
      })
      .catch((err) => console.error(err))
  }, [])

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6">
      {data.map((item) => (
        <Card img={item.url} title={item.name} />
      ))}
    </div>
  )
}

export default Home
