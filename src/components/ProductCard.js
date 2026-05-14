import React,{useContext} from "react"
import {Link} from "react-router-dom"
import {CartContext} from "../context/CartContext"

function ProductCard({product}){

const {addToCart} = useContext(CartContext)

return(

<div className="card">

{/* Only image is clickable */}
<Link to={`/product/${product.id}`}>
<img src={product.image} alt={product.name}/>
</Link>

{/* Text is NOT a link */}
<h3>{product.name}</h3>

<p>${product.price}</p>

<button onClick={()=>addToCart(product)}>
Add To Cart
</button>

</div>

)

}

export default ProductCard