import React from 'react'
import { useSelector } from 'react-redux'
import CartItem from '../components/cartItem'

const MyCart = () => {
    const carts = useSelector((state) => state.cart)

    const calculateSubtotal = () => {
        return carts.reduce((total, item) => total + (item.price * item.quantity), 0)
    }

    const subtotal = calculateSubtotal()
    const shipping = 4.99;
    const total = subtotal > 0 ? subtotal + shipping : 0;

    if (!carts || carts.length === 0) {
        return (
            <div className="min-h-screen bg-base-200 p-8 flex justify-center items-center">
                <h2 className="text-2xl font-bold">Your cart is empty</h2>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-base-200 p-8">

            <h1 className="text-3xl font-bold mb-8 text-neutral-content">Shopping Cart</h1>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Cart Items List */}
                <div className="flex-1 space-y-4">
                    {carts.map((item) => (
                        <CartItem
                            key={item.id}
                            item={item}
                        />
                    ))}
                </div>

                {/* Order Summary */}
                <div className="lg:w-96">
                    <div className="card bg-base-100 shadow-xl">
                        <div className="card-body">
                            <h2 className="card-title mb-4">Summary</h2>

                            <div className="flex justify-between mb-2">
                                <span>Subtotal</span>
                                <span>${subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between mb-4">
                                <span>Shipping</span>
                                <span>${shipping}</span>
                            </div>

                            <div className="divider my-0"></div>

                            <div className="flex justify-between items-center my-4 font-bold text-lg">
                                <span>Total</span>
                                <div className="text-right">
                                    <span>${total.toFixed(2)} USD</span>
                                    <p className="text-xs font-normal opacity-50">including VAT</p>
                                </div>
                            </div>

                            <div className="card-actions">
                                <button className="btn btn-primary btn-block">
                                    Check out
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div >
    )
}

export default MyCart