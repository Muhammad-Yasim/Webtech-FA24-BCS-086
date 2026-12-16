// Shared cart logic, loaded on every page.
// The cart lives in memory (the cart array) and is copied to localStorage so it survives moving between pages.


const CART_KEY="breakoutCart";

const loadCart=()=>{
    try{
        const saved=JSON.parse(localStorage.getItem(CART_KEY));
        return Array.isArray(saved)?saved.filter(item=>item&&item.key&&item.qty>0):[];
    }catch(err){
        return [];
    }
};

let cart=loadCart();
const getCart=()=>cart;
const getCount=()=>cart.reduce((sum,item)=>sum+item.qty,0);
const getTotal=()=>cart.reduce((sum,item)=>sum+item.price*item.qty,0);
const formatPrice=amount=>`Rs. ${amount.toLocaleString("en-US")}`;

const updateBadge=()=>{
    document.querySelectorAll(".cart-count").forEach(badge=>badge.textContent=getCount());
};


const saveCart=()=>{
    localStorage.setItem(CART_KEY,JSON.stringify(cart));
    updateBadge();
};



const addToCart=(product,size,qty=1)=>{
    const key=`${product.id}-${size}`;
    const {id,name,price,image,color}=product;
    const found=cart.find(item=>item.key===key);
    cart=found?cart.map(item=>item.key===key?{...item,qty:item.qty+qty}:item):[...cart,{key,id,name,price,image,color,size,qty}];
    saveCart();
    const bag=document.querySelector(".bag-icon");
    if(bag)bag.animate([{transform:"scale(1)"},{transform:"scale(1.25)"},{transform:"scale(1)"}],{duration:400});
};


const updateQty=(key,qty)=>{
    cart=cart.map(item=>item.key===key?{...item,qty:Math.min(99,Math.max(1,qty))}:item);
    saveCart();
};




const removeItem=key=>{
    cart=cart.filter(item=>item.key!==key);

    saveCart();


};


const clearCart=()=>{
    cart=[];
    saveCart();
};

const fetchProducts=async()=>{
    const res=await fetch("products.json");
    if(!res.ok)throw new Error(`products.json returned ${res.status}`);
    return res.json();
};



const flashAdded=btn=>{
    const text=btn.textContent;
    btn.textContent="ADDED ✓";
    btn.classList.add("added");
    btn.disabled=true;
    setTimeout(()=>{
        btn.textContent=text;
        btn.classList.remove("added");
        btn.disabled=false;
    },1000);
};



updateBadge();
