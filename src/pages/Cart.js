import React,{useContext} from "react";
import {CartContext} from "../context/CartContext";
import {Link} from "react-router-dom";

function Cart(){

const {cart,removeFromCart,total} = useContext(CartContext);

return(

<div className="cart">

<h2>Your Cart</h2>

{cart.map(item=>(
<div key={item.id} className="cart-item">

<h3>{item.name}</h3>
<p>${item.price}</p>

<button onClick={()=>removeFromCart(item.id)}>
Remove
</button>

</div>
))}

<h2>Total: ${total}</h2>

<Link to="/checkout">
<button>Checkout</button>
</Link>

</div>

)

}

export default Cart;