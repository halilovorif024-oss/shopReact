import React, { useEffect, useState } from 'react'
import buyed from './components/Core.jsx'

const App = () => {
  const [FullPrice, setFullPrice] = useState(0)
  const [Price, setPrice] = useState({})
  const [Boughted, setBoughted] = useState([])
  const [products, setProducts] = useState([])
  const [bought, setbought] = useState([])
  // for export data
  let ExportProducts = products

  function price(narxiii, id, number) {
    if (number == 0) {
      const soni = (Price[id] || 0) + 1
      setPrice({ ...Price, [id]: soni })
      setFullPrice(FullPrice + narxiii)
    } else if (number == 1) {
      if (!Price[id]) {
        alert("nope")
      } else {
        const soni = Price[id] - 1
        setPrice({ ...Price, [id]: soni })
        setFullPrice(FullPrice - narxiii)
      }
    } else if (number == 2) {
      setPrice({ ...Price, [id]: 0 })
      setFullPrice(FullPrice - narxiii * (Price[id] || 0))
    } else if (number == 3) {
      setPrice({})
      setFullPrice(0)
    }
  }

  const newData = async () => {
    try {
      const request = await fetch("https://dummyjson.com/products")
      const response = await request.json()
      setProducts(response.products)
    } catch (e) {
      console.error(e)
    }
  }

  useEffect(() => {
    newData()

  }, [])

  return (
    <div className='flex flex-wrap gap-10 container max-w-[90%] mx-auto py-10 items-center justify-evenly'>
      {products?.map((item) => (
        <div key={item.id} className="card bg-base-300 w-96 shadow-sm transition-all">
          <figure>
            <img src={item.thumbnail} alt="Shoes" />
          </figure>
          <div className="card-body">
            <h2 className="card-title">{item.brand}</h2>
            <p>{item.title}</p>
            <p>{item.price}</p>
            <p>{(item.price * (Price[item.id] || 0)).toFixed(2)}</p>
            <div className="card-actions justify-end">
              <button onClick={() => price(item.price, item.id, 0)} className="btn btn-primary">Buy Now</button>
              <button onClick={() => price(item.price, item.id, 1)} className="btn btn-primary">Resign Now</button>
              <button onClick={() => price(item.price, item.id, 2)} className="btn btn-primary">Reset Now</button>
            </div>
          </div>
        </div>
      ))}

      <div className='mt-30 w-200'>
        <p>{FullPrice.toFixed(2)}</p>
        <button className='btn btn-primary' onClick={() => price(0, 0, 3)}>
          Reset
        </button>
        <button className='btn btn-primary' onClick={() => Buyed()} >
          boughted
        </button>
        <ul>

        </ul>
      </div>
      <ul>
        {
          Boughted.map(item => (
            <li key={item.id}>
              {item.title} x {item.counted} = {item.total.toFixed(2)}
            </li>
          ))}
      </ul>
    </div>
  )
}

export default App