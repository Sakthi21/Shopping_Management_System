import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Admin({ products, addNewProduct, deleteProduct, updateProduct })
{
    const navigate = useNavigate()
    const [name, setName] = useState("")
    const [price, setPrice] = useState("")
    const [quantity, setQuantity] = useState("")
    const [category, setCategory] = useState("")
    const [editId, setEditId] = useState("")
    // CLEAR FORM
    const clearForm = () =>
    {
        setEditId("")
        setName("")
        setPrice("")
        setQuantity("")
        setCategory("")
    }
    // ADD OR UPDATE PRODUCT
    const saveProduct = async () =>
    {
        if(name === "" || price === "" || quantity === "" || category === "")
        {
            alert("Please Fill All Fields")
            return
        }
        if(Number(price) < 0 || Number(quantity) < 0)
        {
            alert("Price and Quantity cannot be negative")
            return
        }
        const product = {
            name: name,
            price: Number(price),
            quantity: Number(quantity),
            category: category
        }
        try
        {
            if(editId)
            {
                await updateProduct(editId, product)
                alert("Product Updated Successfully!")
            }
            else
            {
                await addNewProduct(product)
                alert("Product Added Successfully!")
            }
            clearForm()
        }
        catch(err)
        {
            alert("Operation Failed!")
        }
    }
    // EDIT PRODUCT
    const editProduct = (product) =>
    {
        setEditId(product._id)
        setName(product.name)
        setPrice(product.price)
        setQuantity(product.quantity)
        setCategory(product.category)
    }
    return(
        <div>

            <button onClick={() => navigate("/main")}>
                HOME
            </button>
            <h2>Admin Dashboard</h2>
            <h3>{editId ? "Update Product" : "Add New Product"}</h3>
            <input
                type="text"
                placeholder="Product Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />
            <br />
            <input
                type="number"
                placeholder="Price"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
            />
            <br />
            <input
                type="number"
                placeholder="Quantity"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
            />
            <br />
            <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}>
                <option value="">Select Category</option>
                <option value="Electronics">Electronics</option>
                <option value="Groceries">Groceries</option>
                <option value="Stationeries">Stationeries</option>
                <option value="Essentials">Essentials</option>
            </select>
            <br />
            <button onClick={saveProduct}>
                {editId ? "Update Product" : "Add Product"}
            </button>
            <button onClick={clearForm}>
                Clear
            </button>
            <h3>Product List</h3>
            {products.map((product) =>
                <div key={product._id}>
                    <p>Product: {product.name}</p>
                    <p>Price: Rs.{product.price}</p>
                    <p>Quantity: {product.quantity}</p>
                    <p>Category: {product.category}</p>
                    <button onClick={() => editProduct(product)}>
                        Edit
                    </button>
                    <button onClick={() => deleteProduct(product._id)}>
                        Delete
                    </button>
                    <hr />
                </div>
            )}
        </div>
    )
}
export default Admin