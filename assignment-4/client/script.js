//Homepage,loads the products from our API (GET /api/products) and renders each product
let products=[];

const lists=document.querySelectorAll(".product-list[data-category]");
const renderSizes=({_id,sizes})=>sizes.map((size,i)=>`<input type="radio" name="size-${_id}" id="${_id}-${size}" value="${size}"${i===0?" checked":""}><label for="${_id}-${size}">${size}</label>`).join("");

const renderCard=product=>
    `<div class="product-card">
    <a href="productPage.html"><img src="${product.image}" alt="${product.name}"></a>
    <p>${product.name}</p>
    <p>${formatPrice(product.price)}</p>
    <div class="card-sizes">${renderSizes(product)}</div>
    <button type="button" class="add-btn" data-id="${product._id}">ADD TO CART</button>
    </div>`;


const renderProducts=()=>{
    lists.forEach(list=>{
        const items=products.filter(product=>product.category===list.dataset.category);
        list.innerHTML=items.length?items.map(renderCard).join(""):`<p class="list-msg">No products found.</p>`;
    });
};

const loadProducts=async()=>{
    try{
        products=await api("/api/products");
        renderProducts();
    }catch(err){
        console.error("Could not load products:",err);
        lists.forEach(list=>list.innerHTML=`<p class="list-msg">Products could not be loaded. Make sure the server is running.</p>`);
    }
};

document.addEventListener("click",e=>{


    const btn=e.target.closest(".add-btn");
    if(!btn)
        return;
    const product=products.find(item=>item._id===btn.dataset.id);
    const size=btn.closest(".product-card").querySelector("input:checked").value;

    addToCart(product,size);
    flashAdded(btn);
});

loadProducts();
