import React from 'react'
import ProductList from '../components/productList'
import Form from '../components/form'
import { useSelector } from "react-redux"

const Home = () => {
    const products = useSelector((state) => state.products);
    return (
        <div className="container mx-auto p-4">
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-4">
                <div className="lg:col-span-3">
                    <ProductList products={products} />
                </div>
                <div className="lg:col-span-1">
                    <Form />
                </div>
            </div>
        </div>
    )
}

export default Home