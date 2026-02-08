import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { removeFromCart, increaseQuantity, decreaseQuantity } from '../redux/carts/actions'
import { Plus, Minus, Trash2 } from "lucide-react";

const CartItem = ({ item }) => {
    console.log(item)
    const dispatch = useDispatch()
    const products = useSelector((state) => state.products)

    const handleRemove = () => {
        dispatch(removeFromCart({ id: item.productId, quantity: item.quantity }))
    }

    const handleIncrease = () => {
        const product = products.find(p => p.id === item.productId);
        if (product && product.quantity > 0) {
            dispatch(increaseQuantity({ id: item.id, productId: item.productId }))
        } else {
            alert("Out of stock!");
        }
    }

    const handleDecrease = () => {
        if (item.quantity > 1) {
            dispatch(decreaseQuantity({ id: item.id, productId: item.productId }))
        } else {
            handleRemove()
        }
    }

    return (
        <div className="card card-side bg-base-100 shadow-xl p-4 transition-all hover:shadow-2xl">
            <figure className="w-48 h-32 flex-shrink-0">
                <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover rounded-lg"
                />
            </figure>
            <div className="card-body py-2 px-4 flex-row items-center justify-between w-full">
                <div className="flex-1">
                    <h2 className="card-title text-lg">{item.name}</h2>
                    <p className="text-md opacity-70">Price: ${item.price}</p>
                    <p className="text-sm opacity-50">Category: {item.category}</p>
                </div>
                <div className="flex items-center gap-6">
                    <div className="join border border-base-300 rounded-lg">
                        <button
                            className="join-item btn btn-sm btn-ghost"
                            onClick={handleDecrease}
                        >
                            <Minus size={16} />
                        </button>
                        <button className="join-item btn btn-sm no-animation bg-base-100 cursor-default border-none">
                            {item.quantity}
                        </button>
                        <button
                            className="join-item btn btn-sm btn-ghost"
                            onClick={handleIncrease}
                        >
                            <Plus size={16} />
                        </button>
                    </div>
                    <div className="text-right min-w-[80px]">
                        <p className="font-bold text-lg">${(item.price * item.quantity).toFixed(2)}</p>
                    </div>
                    <button
                        className="btn btn-ghost btn-sm btn-circle text-error hover:bg-error/10"
                        onClick={handleRemove}
                    >
                        <Trash2 size={20} />
                    </button>
                </div>
            </div>
        </div>
    )
}

export default CartItem