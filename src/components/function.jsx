export default function buyed() {
    export const bought = products
      .filter(p => (Price[p.id] || 0) > 0)
      .map(p => ({
        id: p.id,
        title: p.title,
        counted: Price[p.id],
        total: p.price * Price[p.id],
      }))

    setBoughted(bought)
  }