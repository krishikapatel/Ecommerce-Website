import React from "react"
import { useNavigate } from "react-router-dom"

function Checkout(){

const navigate = useNavigate()

const placeOrder = () => {

alert("✅ Order placed successfully!")

navigate("/")

}

return(

<div className="checkout">

<h2>Checkout</h2>

<input placeholder="Full Name"/>
<input placeholder="Address"/>
<input placeholder="City"/>
<input placeholder="Phone"/>

<button onClick={placeOrder}>
Place Order
</button>

</div>

)

}

export default Checkout