import { useDispatch } from 'react-redux'
import { addToCart } from '../redux/carts/actions'
import React, { useState } from 'react'

const Card = ({ id, image, name, price, description, category, quantity }) => {
    console.log()
    const dispatch = useDispatch()
    const [cart, setCart] = useState([])
    const handleAddToCart = () => {
        const product = { id, image, name, price, description, category, quantity: 1 }
        dispatch(addToCart(product))
    }

    return (
        <div className="card bg-base-100 w-full shadow-sm">
            <figure className="relative">
                <img
                    src={image}
                    alt={name}
                    className="w-full h-56 object-cover"
                />
                {category && <div className="badge badge-secondary absolute top-2 right-2 p-3">{category}</div>}
            </figure>
            <div className="card-body">
                <h2 className="card-title justify-between">
                    {name}
                </h2>
                <p>{description}</p>
                <div className="flex justify-between items-center mt-4">
                    <span className="text-sm opacity-70">Available: {quantity}</span>
                    <span className="text-xl font-bold">${price}</span>
                </div>
                <div className="card-actions mt-4">
                    {quantity > 0 ? (
                        <button className="btn btn-primary w-full" onClick={handleAddToCart}>Add to Cart</button>
                    ) : (
                        <button className="btn btn-primary w-full" disabled>Out of Stock</button>
                    )}
                </div>
            </div>
        </div>
    )
}

export default Card