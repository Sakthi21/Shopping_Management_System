import React, { useState, useEffect } from 'react'
import './App.css'
import { BrowserRouter,Route,Routes} from 'react-router-dom'
import Home from './Home'
import Admin from './Admin'
import User from './User'
import axios from 'axios'
function App()
{
    const API_URL = "http://localhost:3500"
    const [products, setProducts] = useState([])
    // GET ALL PRODUCTS
    const fetchProducts = async () =>
    {
        try
        {
            const res = await axios.get(`${API_URL}/products`)
            setProducts(res.data)
        }
        catch(err)
        {
            console.log("Fetch Error:", err)
        }
    }
    useEffect(() =>
    {
        fetchProducts()
    }, [])
    // INSERT PRODUCT
    const addNewProduct = async (product) =>
    {
        try
        {
            const res = await axios.post(`${API_URL}/newpro`, product)
            await fetchProducts()
            return res.data
        }
        catch(err)
        {
            console.log("Insert Error:", err)
            throw err
        }
    }
    // DELETE PRODUCT
    const deleteProduct = async (id) =>
    {
        try
        {
            await axios.delete(`${API_URL}/delpro/${id}`)
            await fetchProducts()
            alert("Product Deleted Successfully!")
        }
        catch(err)
        {
            console.log("Delete Error:", err)
            alert("Product Deletion Failed!")
        }
    }
    // UPDATE PRODUCT
    const updateProduct = async (id, updatedProduct) =>
    {
        try
        {
            const res = await axios.put(
                `${API_URL}/updpro/${id}`,
                updatedProduct
            )
            await fetchProducts()
            return res.data
        }
        catch(err)
        {
            console.log("Update Error:", err)
            throw err
        }
    }
    // CHECKOUT AND UPDATE STOCK
    const checkoutProducts = async (items) =>
    {
        try
        {
            const res = await axios.post(`${API_URL}/checkout`, {
                items: items
            })
            await fetchProducts()
            return res.data
        }
        catch(err)
        {
            console.log("Checkout Error:", err)
            throw err
        }
    }
    return(
        <div className="App">
            <h1>Shopping Management System</h1>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/admin" element={
                            <Admin
                                products={products}
                                fetchProducts={fetchProducts}
                                addNewProduct={addNewProduct}
                                deleteProduct={deleteProduct}
                                updateProduct={updateProduct}
                            />
                        }
                    />
                    <Route path="/user" element={
                            <User
                                products={products}
                                fetchProducts={fetchProducts}
                                checkoutProducts={checkoutProducts}
                            />
                        }
                    />
                </Routes>
            </BrowserRouter>
        </div>
    )
}
export default App