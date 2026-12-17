//finds product in products.json and attach buttons



let product=null;

const info=document.querySelector(".info");
const floatSize=document.querySelector(".float-size");
const selectedSize=()=>document.querySelector('input[name="size"]:checked').value;

const loadProduct=async()=>{
    try{
        const products=await fetchProducts();
        product=products.find(item=>item.id===info.dataset.id);
    }catch(err){
        console.error("Could not load product:",err);
    }
};

document.querySelector(".sizes").addEventListener("change",()=>{
    floatSize.textContent=`${selectedSize()} / ${product?product.color:"WHITE"}`;
});

document.querySelectorAll(".btn-black,.float-btn").forEach(btn=>{
    btn.addEventListener("click",()=>{
        if(!product)
            return;
        addToCart(product,selectedSize());
        flashAdded(btn);
    });
});

document.querySelector(".btn-white").addEventListener("click",()=>{
    if(!product)
        return;
    addToCart(product,selectedSize());
    location.href="checkout.html";
});



loadProduct();
