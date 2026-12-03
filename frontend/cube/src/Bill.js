import React from 'react'

function Bill({ cart })
{
    const totalAmount = cart.reduce((total, item) =>
        total + Number(item.price), 0)
    return(
        <div>
            <h2>Shopping Bill</h2>
            {cart.map((item, index) =>
                <p key={index}>
                    {item.name} - Rs.{item.price}
                </p>
            )}
            <h3>Total Quantity: {cart.length}</h3>
            <h3>Total Amount: Rs.{totalAmount}</h3>
            <h3>Thank You For Shopping!</h3>
        </div>
    )
}
export default Bill