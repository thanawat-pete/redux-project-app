import React, { useState } from 'react'
import { useDispatch } from "react-redux"
import { addProduct } from "../redux/products/actions"

const Form = () => {
    const dispatch = useDispatch();
    const [imageUrl, setImageUrl] = useState("");

    const onSubmit = (e) => {
        e.preventDefault();
        const product = {
            name: e.target.name.value,
            category: e.target.category.value,
            image: e.target.image.value,
            price: e.target.price.value,
            quantity: e.target.quantity.value,
            description: "Product Description", // Adding a default or form-based description
        };
        dispatch(addProduct(product));
        e.target.reset(); // Reset form after submission
        setImageUrl(""); // Reset image preview
    };

    return (
        <div className="card bg-base-100 w-full shrink-0 shadow-2xl sticky top-4">
            <form className="card-body" onSubmit={onSubmit}>
                <h2 className="card-title justify-center text-sm font-bold mb-4 opacity-70 uppercase">Add New Product</h2>

                <div className="grid grid-cols-2 gap-4">
                    {/* Product Name */}
                    <div className="form-control col-span-2">
                        <label className="label">
                            <span className="label-text">Product Name</span>
                        </label>
                        <input type="text" name="name" placeholder="Product Name" className="input input-bordered w-full bg-base-200" required />
                    </div>

                    {/* Category */}
                    <div className="form-control col-span-2">
                        <label className="label">
                            <span className="label-text">Category</span>
                        </label>
                        <select name="category" className="select select-bordered w-full bg-base-200" defaultValue="">
                            <option disabled value="">Select a category</option>
                            <option>Electronics</option>
                            <option>Clothing</option>
                            <option>Home</option>
                            <option>Toys</option>
                        </select>
                    </div>

                    {/* Image URL */}
                    <div className="form-control col-span-2">
                        <label className="label">
                            <span className="label-text">Image Url</span>
                        </label>
                        <input
                            type="url"
                            name="image"
                            placeholder="https://example.com/image.jpg"
                            className="input input-bordered w-full bg-base-200"
                            required
                            onChange={(e) => setImageUrl(e.target.value)}
                        />
                    </div>

                    {/* Image Preview */}
                    {imageUrl && (
                        <div className="col-span-2 flex justify-center mt-2">
                            <img src={imageUrl} alt="Preview" className="h-40 object-cover rounded-lg shadow-md" onError={(e) => e.target.style.display = 'none'} />
                        </div>
                    )}

                    {/* Price */}
                    <div className="form-control col-span-1">
                        <label className="label">
                            <span className="label-text">Price</span>
                        </label>
                        <input type="number" name="price" placeholder="Price" className="input input-bordered w-full bg-base-200" required />
                    </div>

                    {/* Quantity */}
                    <div className="form-control col-span-1">
                        <label className="label">
                            <span className="label-text">Quantity</span>
                        </label>
                        <input type="number" name="quantity" placeholder="Quantity" className="input input-bordered w-full bg-base-200" required />
                    </div>

                    {/* Submit Button */}
                    <div className="form-control col-span-2 mt-4">
                        <button type="submit" className="btn btn-primary w-full">Add Product</button>
                    </div>
                </div>
            </form>
        </div>
    )
}

export default Form