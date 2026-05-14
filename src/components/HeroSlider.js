import React,{useState} from "react";

const images = [
"https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da",
"https://img.freepik.com/free-psd/black-friday-super-sale-facebook-cover-banner-template_120329-5177.jpg?semt=ais_hybrid&w=740&q=80",
"https://img.freepik.com/free-vector/gradient-shopping-discount-horizontal-sale-banner_23-2150321996.jpg?semt=ais_hybrid&w=740&q=80"
];

function HeroSlider(){

const [index,setIndex] = useState(0);

const next = ()=>setIndex((index+1)%images.length);
const prev = ()=>setIndex((index-1+images.length)%images.length);

return(

<div className="slider">

<button onClick={prev}>◀</button>

<img src={images[index]} alt="banner"/>

<button onClick={next}>▶</button>

</div>

)

}

export default HeroSlider;