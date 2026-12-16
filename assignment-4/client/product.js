//loads this page's product from our API (GET /api/products/:id) and attaches the buttons
let product=null;

const info=document.querySelector(".info");
const floatSize=document.querySelector(".float-size");
const selectedSize=()=>document.querySelector('input[name="size"]:checked').value;

const showProduct=()=>{
    document.querySelectorAll(".name,.float-name").forEach(el=>el.textContent=product.name);
    document.querySelectorAll(".price,.float-price").forEach(el=>el.textContent=formatPrice(product.price));
    floatSize.textContent=`${selectedSize()} / ${product.color}`;
};

const loadProduct=async()=>{
    try{
        product=await api(`/api/products/${info.dataset.id}`);
        showProduct();
    }catch(err){
        console.error("Could not load product:",err);
    }
};

document.querySelector(".sizes").addEventListener("change",()=>{
    floatSize.textContent=`${selectedSize()} / ${product?product.color:"WHITE"}`;
});

document.querySelectorAll(".btn-black,.float-btn").forEach(btn=>{
    btn.addEventListener("click",()=>{
        if(!product)return;
        addToCart(product,selectedSize());
        flashAdded(btn);
    });
});

document.querySelector(".btn-white").addEventListener("click",()=>{
    if(!product)return;
    addToCart(product,selectedSize());
    location.href="checkout.html";
});



loadProduct();
