const list=document.getElementById("cart-list");
const layout=document.getElementById("cart-layout");
const emptyBox=document.getElementById("cart-empty");
const note=document.getElementById("order-note");

const renderItem=({key,name,price,image,size,color,qty})=>
    `<div class="cart-row cart-item" data-key="${key}">
    <div class="item-info">
        <img src="${image}" alt="${name}">
        <div>
            <p class="item-name">${name}</p>
            <p class="item-price">${formatPrice(price)}</p>
            <p class="item-meta">${size} / ${color}</p>
        </div>
    </div>
    <span class="item-size">${size}</span>
    <span class="item-color">${color}</span>
    <div class="item-qty">
        <div class="qty-box">
            <button type="button" data-action="dec" aria-label="Decrease quantity"${qty<=1?" disabled":""}>&minus;</button>
            <input type="number" class="qty-input" min="1" max="99" value="${qty}" aria-label="Quantity">
            <button type="button" data-action="inc" aria-label="Increase quantity"${qty>=99?" disabled":""}>+</button>
        </div>
        <button type="button" class="remove-btn" data-action="remove">REMOVE</button>
    </div>
    </div>`;


const renderCart=()=>{
    const items=getCart();
    const total=getTotal();
    document.getElementById("bag-count").textContent=getCount();
    emptyBox.hidden=items.length>0;
    layout.hidden=items.length===0;
    list.innerHTML=items.map(renderItem).join("");
    document.getElementById("cart-total").textContent=formatPrice(total);
    document.getElementById("installment").textContent=formatPrice(Math.round(total/3));
};

list.addEventListener("click",e=>{
    const btn=e.target.closest("[data-action]");
    if(!btn)
        return;
    const {key}=btn.closest(".cart-item").dataset;
    const item=getCart().find(entry=>entry.key===key);
    const {action}=btn.dataset;
    if(action==="inc")updateQty(key,item.qty+1);
    else if(action==="dec")updateQty(key,item.qty-1);
    else if(action==="remove")removeItem(key);
    renderCart();
});


list.addEventListener("change",e=>{
    if(!e.target.matches(".qty-input"))return;
    const qty=parseInt(e.target.value,10);
    updateQty(e.target.closest(".cart-item").dataset.key,Number.isNaN(qty)?1:qty);
    renderCart();
});


note.value=localStorage.getItem("breakoutNote")||"";
note.addEventListener("input",()=>localStorage.setItem("breakoutNote",note.value));


renderCart();
