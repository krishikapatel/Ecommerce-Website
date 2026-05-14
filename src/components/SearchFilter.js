import React from "react"

function SearchFilter({setSearch,setCategory}){

return(

<div className="filters">

<input
placeholder="Search products..."
onChange={(e)=>setSearch(e.target.value)}
/>

<select onChange={(e)=>setCategory(e.target.value)}>

<option value="all">All</option>
<option value="electronics">Electronics</option>
<option value="fashion">Fashion</option>

</select>

</div>

)

}

export default SearchFilter