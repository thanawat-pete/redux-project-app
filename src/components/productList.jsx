import React from 'react'
import Card from './card'

const ProductList = ({ products }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {products.map((product, index) => (
                <Card
                    key={index}
                    id={product.id}
                    image={product.image}
                    name={product.name}
                    price={product.price}
                    description={product.description}
                    category={product.category}
                    quantity={product.quantity}
                />
            ))}
        </div>
    )
}

export default ProductList