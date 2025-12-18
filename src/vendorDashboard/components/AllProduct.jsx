import React, { useState } from 'react'
import { API_URL } from '../data/ApiPath'

const AllProduct = () => {

    const [products, setproducts] = useState([])

    const productsHandlers = async () => {
        const firmId = localStorage.getItem('firmId')
        try {
            const responce = await fetch(`${API_URL}/product/${firmId}/products`)

            const newProductData = await responce.json()
            setproducts(newProductData.product)

            console.log("newproductData", newProductData)
        } catch (error) {
            console.log('error', error)
            alert("failed to fetch products")
        }

    }

    useState(() => {
        productsHandlers()
        console.log("this is useEffect")
    }, [])

    const deleteProductById = async (productId) => {
        try {
            const response = await fetch(`${API_URL}/product/${productId}`, {
                method: 'DELETE'
            })
            if (response.ok) {
                setproducts(products.filter(product => product._id !== productId));
                confirm("are you sure, you want to delete?")
                alert("Product deleted Successfully")
            }
        } catch (error) {
            console.error('Failed to delete product');
            alert('Failed to delete product')
        }
    }
    return (
        <div className='productSection'>
            {!products ? (
                <p>No products added</p>
            ) : (
                <table className="product-table">
                    <thead>
                        <tr>
                            <th>Product Name</th>
                            <th>Price</th>
                            <th>Image</th>
                            <th>Delete</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((item) => {
                            return (

                                <tr key={item._id}>
                                    <td>{item.productName}</td>
                                    <td>₹{item.price}</td>
                                    <td>
                                        {item.image && (
                                            <img src={`${API_URL}/uploads/${item.image}`}
                                                alt={item.productName}
                                                style={{ width: '50px', height: '50px' }}
                                            />
                                        )}
                                    </td>
                                    <td>
                                        <button
                                            onClick={() => deleteProductById(item._id)}
                                            className='deleteBtn'
                                        >Delete</button>
                                    </td>
                                </tr>

                            )
                        })}
                    </tbody>
                </table>
            )}
        </div>
    )
}

export default AllProduct