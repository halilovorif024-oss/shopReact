import Products from '../App.jsx'

export default function Buyed() {
    const newBought = Products
      .filter(p => (Price[p.id] || 0) > 0)
      .map(p => ({
        id: p.id,
        title: p.title,
        counted: Price[p.id],
        total: p.price * Price[p.id],
      }))

    setBoughted(newBought)
  }