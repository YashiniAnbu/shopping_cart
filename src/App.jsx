import { useState } from 'react'
import './App.css'
import productsData from './data/ProductsData.json'
import MyContext from './Components/MyContext'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Cart from './Components/Cart'
import Home from './Components/Home'

const App = () => {
  const [productCount, setProductCount] = useState(0)
  const [addedProducts, setAddedProducts] = useState([])
  const addProductToCart = (product) => {

    const exists = addedProducts.find((p) => p.id === product.id)
    if (!exists) {
      setAddedProducts([...addedProducts,{ ...product, quantity: 1 }])
      setProductCount(productCount + 1)
    }
  }

  const removeProductFromCart = (id) => {
    const updated = addedProducts.filter((p) => p.id !== id)
    setAddedProducts(updated)
    setProductCount(productCount - 1)
  }

  const updateProductQuantity = (quantity,id) => {
    const updated = addedProducts.map((p) =>
      p.id === id
        ? { ...p, quantity: Number(quantity) }
        : p
    )
    setAddedProducts(updated)
  }

  const router = createBrowserRouter([
    {
      path: '/',
      element: <Home />
    },
    {
      path: '/cart',
      element: <Cart />
    },
  ])
  
  return (
    <MyContext.Provider
      value={{
        productsData,
        productCount,
        setProductCount,
        setAddedProducts,
        addProductToCart,
        removeProductFromCart,
        updateProductQuantity,
        addedProducts,
      }}
    >
      <RouterProvider router={router} />
    </MyContext.Provider>
  )
}
export default App