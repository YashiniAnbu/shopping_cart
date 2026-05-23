import React, { useContext } from 'react'
import Card from './Card'
import MyContext from './MyContext'

const ProductsContainer = () => {
  const { productsData } = useContext(MyContext)
  return (
    <div className="products-container">
      {productsData.products.map((product, index) => (
        <Card key={index} product={product} />
      ))}
    </div>
  )
}
export default ProductsContainer