import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Cart from './Cart'

function User({ products, fetchProducts, checkoutProducts })
{
    const navigate = useNavigate()

    const [search, setSearch] = useState("")
    const [category, setCategory] = useState("")
    const [cart, setCart] = useState([])
    const [showCart, setShowCart] = useState(false)
    const [selectedQty, setSelectedQty] = useState({})

    // INCREASE QUANTITY
    const increaseQty = (product) =>
    {
        const currentQty = selectedQty[product._id] || 1

        if(currentQty >= product.quantity)
        {
            alert("Available quantity is only " + product.quantity)
            return
        }

        setSelectedQty({
            ...selectedQty,
            [product._id]: currentQty + 1
        })
    }

    // DECREASE QUANTITY
    const decreaseQty = (product) =>
    {
        const currentQty = selectedQty[product._id] || 1

        if(currentQty > 1)
        {
            setSelectedQty({
                ...selectedQty,
                [product._id]: currentQty - 1
            })
        }
    }

    // ADD TO CART
    const addToCart = (product) =>
    {
        const qty = selectedQty[product._id] || 1

        if(product.quantity <= 0)
        {
            alert("Product is Out of Stock")
            return
        }

        const existingItem = cart.find(item => item._id === product._id)

        const alreadyInCart = existingItem ? existingItem.cartQty : 0

        if(alreadyInCart + qty > product.quantity)
        {
            alert("Only " + product.quantity + " items are available")
            return
        }

        if(existingItem)
        {
            setCart(cart.map(item =>
                item._id === product._id
                ? { ...item, cartQty: item.cartQty + qty }
                : item
            ))
        }
        else
        {
            setCart([...cart, { ...product, cartQty: qty }])
        }

        alert("Product Added To Cart")
    }

    // SEARCH AND CATEGORY FILTER
    const filteredProducts = products.filter((product) =>
    {
        return product.name.toLowerCase().includes(search.toLowerCase()) &&
        (category === "" || product.category === category)
    })

    // SHOW CART
    if(showCart)
    {
        return(
            <Cart
                cart={cart}
                setCart={setCart}
                checkoutProducts={checkoutProducts}
                onBack={() => setShowCart(false)}
                onHome={() => navigate("/main")}
            />
        )
    }

    return(
        <div>

            <button onClick={() => navigate("/main")}>
                HOME
            </button>

            <h2>User Dashboard</h2>

            <input
                type="text"
                placeholder="Search Product"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            <br />

            <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
            >
                <option value="">All Categories</option>
                <option value="Electronics">Electronics</option>
                <option value="Groceries">Groceries</option>
                <option value="Stationeries">Stationeries</option>
                <option value="Essentials">Essentials</option>
            </select>

            <button onClick={fetchProducts}>
                Refresh Products
            </button>

            <button onClick={() => setShowCart(true)}>
                View Cart ({cart.length})
            </button>

            <h3>Available Products</h3>

            {filteredProducts.length === 0 &&
                <p>No Products Found</p>
            }

            {filteredProducts.map((product) =>
                <div key={product._id}>

                    <h3>{product.name}</h3>

                    <p>Price: Rs.{product.price}</p>

                    <p>Category: {product.category}</p>

                    <p>Available Quantity: {product.quantity}</p>

                    <button onClick={() => decreaseQty(product)}>
                        -
                    </button>

                    <span> {selectedQty[product._id] || 1} </span>

                    <button onClick={() => increaseQty(product)}>
                        +
                    </button>

                    <button
                        onClick={() => addToCart(product)}
                        disabled={product.quantity === 0}
                    >
                        Add To Cart
                    </button>

                    <hr />

                </div>
            )}

        </div>
    )
}

export default User