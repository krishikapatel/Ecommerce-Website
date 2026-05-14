import React,{useState} from "react"
import HeroSlider from "../components/HeroSlider"
import ProductCard from "../components/ProductCard"
import SearchFilter from "../components/SearchFilter"
import products from "../data/products"

function Home(){

const [search,setSearch] = useState("")
const [category,setCategory] = useState("all")

const filtered = products.filter((product)=>{

return(
product.name.toLowerCase().includes(search.toLowerCase()) &&
(category==="all" || product.category===category)
)

})

return(

<div>

<HeroSlider/>

<SearchFilter
setSearch={setSearch}
setCategory={setCategory}
/>

<div className="products">

{filtered.map(product=>(
<ProductCard key={product.id} product={product}/>
))}

</div>

</div>

)

}

export default Home