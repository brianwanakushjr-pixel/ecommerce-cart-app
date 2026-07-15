import { useState } from 'react'
import './App.css'

const PRODUCTS = [
  { id: 1, name: 'Wireless Headphones', price: 49.99, image: 'https://picsum.photos/seed/headphones/300/200' },
  { id: 2, name: 'Coffee Mug', price: 12.5, image: 'https://picsum.photos/seed/mug/300/200' },
  { id: 3, name: 'Backpack', price: 39.99, image: 'https://picsum.photos/seed/backpack/300/200' },
  { id: 4, name: 'Desk Lamp', price: 24.0, image: 'https://picsum.photos/seed/lamp/300/200' },
  { id: 5, name: 'Notebook Set', price: 9.99, image: 'https://picsum.photos/seed/notebook/300/200' },
]

function App() {
  const [cart, setCart] = useState([])

  function addToCart(product) {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id)
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  function removeFromCart(id) {
    setCart((prev) => prev.filter((item) => item.id !== id))
  }

  function updateQuantity(id, quantity) {
    if (quantity < 1) return
    setCart((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    )
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <div className="app">
      <h1>Shop</h1>

      <div className="product-list">
        {PRODUCTS.map((product) => (
          <div className="product-card" key={product.id}>
            <img src={product.image} alt={product.name} className="product-image" />
            <h3>{product.name}</h3>
            <p>${product.price.toFixed(2)}</p>
            <button onClick={() => addToCart(product)}>Add to Cart</button>
          </div>
        ))}
      </div>

      <div className="cart">
        <h2>Cart</h2>
        {cart.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            {cart.map((item) => (
              <div className="cart-item" key={item.id}>
                <span>{item.name}</span>
                <input
                  type="number"
                  min="1"
                  value={item.quantity}
                  onChange={(e) =>
                    updateQuantity(item.id, Number(e.target.value))
                  }
                />
                <span>${(item.price * item.quantity).toFixed(2)}</span>
                <button onClick={() => removeFromCart(item.id)}>Remove</button>
              </div>
            ))}
            <h3>Total: ${total.toFixed(2)}</h3>
          </>
        )}
      </div>
    </div>
  )
}

export default App