import React, { useState } from 'react'
function Cart({ cart, setCart, checkoutProducts, onBack, onHome })
{
    const [showBill, setShowBill] = useState(false)
    const [paying, setPaying] = useState(false)
    const [bill, setBill] = useState([])
    const increaseQty = (item) =>
    {
        if(item.cartQty >= item.quantity)
        {
            alert("Only " + item.quantity + " items are available")
            return
        }
        setCart(cart.map(product =>
            product._id === item._id
            ? { ...product, cartQty: product.cartQty + 1 }
            : product
        ))
    }
    const decreaseQty = (item) =>
    {
        if(item.cartQty > 1)
        {
            setCart(cart.map(product =>
                product._id === item._id
                ? { ...product, cartQty: product.cartQty - 1 }
                : product
            ))
        }
    }
    const removeItem = (id) =>
    {
        setCart(cart.filter(item => item._id !== id))
    }

    const totalAmount = cart.reduce((total, item) =>
        total + (Number(item.price) * item.cartQty), 0)

    const totalQuantity = cart.reduce((total, item) =>
        total + item.cartQty, 0)

    const makePayment = async () =>
    {
        try
        {
            setPaying(true)
            const purchasedItems = cart.map(item => ({
                id: item._id,
                quantity: item.cartQty
            }))
            await checkoutProducts(purchasedItems)
            setBill([...cart])
            setCart([])
            setShowBill(true)
            alert("Payment Successful!")
        }
        catch(err)
        {
            alert(err.response?.data?.message || "Payment Failed!")
        }
        finally
        {
            setPaying(false)
        }
    }
    if(showBill)
    {
        const billAmount = bill.reduce((total, item) =>
            total + (Number(item.price) * item.cartQty), 0)

        const billQuantity = bill.reduce((total, item) =>
            total + item.cartQty, 0)

        return(
            <div>
                <h2>Shopping Bill</h2>
                <hr />
                {bill.map((item) =>
                    <div key={item._id}>
                        <p>Product: {item.name}</p>
                        <p>Price: Rs.{item.price}</p>
                        <p>Quantity: {item.cartQty}</p>
                        <p>Subtotal: Rs.{item.price * item.cartQty}</p>
                        <hr />
                    </div>
                )}
                <h3>Total Quantity: {billQuantity}</h3>
                <h3>Total Amount: Rs.{billAmount}</h3>
                <h3>Payment Successful!</h3>
                <h3>Thank You For Shopping!</h3>
                <button onClick={onHome}> HOME </button>
            </div>
        )
    }
    return(
        <div>
            <button onClick={onBack}>BACK</button>
            <button onClick={onHome}>HOME</button>
            <h2>Shopping Cart</h2>
            {cart.length === 0 &&
                <p>Your Cart Is Empty</p>
            }
            {cart.map((item) =>
                <div key={item._id}>
                    <h3>{item.name}</h3>
                    <p>Price: Rs.{item.price}</p>
                    <button onClick={() => decreaseQty(item)}>
                        -
                    </button>
                    <span> {item.cartQty} </span>
                    <button onClick={() => increaseQty(item)}>
                        +
                    </button>
                    <p> Subtotal: Rs.{item.price * item.cartQty} </p>
                    <button onClick={() => removeItem(item._id)}>Remove</button>
                    <hr />
                </div>
            )}
            <h3>Total Quantity: {totalQuantity}</h3>
            <h3>Total Amount: Rs.{totalAmount}</h3>
            <button
                onClick={makePayment}
                disabled={cart.length === 0 || paying}>
                {paying ? "Processing..." : "PAY"}
            </button>
        </div>
    )
}
export default Cart