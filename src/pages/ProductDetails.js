import React,{useContext} from "react"
import {useParams} from "react-router-dom"
import {CartContext} from "../context/CartContext"
import products from "../data/products"

function ProductDetails(){

const {id} = useParams()
const {addToCart} = useContext(CartContext)

const product = products.find(p=>p.id===Number(id))

return(

<div className="details">

<img src={product.image} alt={product.name}/>

<div>

<h2>{product.name}</h2>

<h3>${product.price}</h3>

<button onClick={()=>addToCart(product)}>
Add To Cart
</button>

</div>

</div>

)

}

export default ProductDetails