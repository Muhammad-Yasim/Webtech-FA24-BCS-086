//account page: shows who is logged in and their orders from GET /api/orders (a login-only route)
const auth=getAuth();
const ordersMsg=document.getElementById("orders-msg");
const ordersList=document.getElementById("orders-list");
const formatDate=date=>new Date(date).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});

const renderOrder=({_id,createdAt,items,total})=>
    `<div class="order">
    <div class="order-head">
        <span><b>${orderNumber(_id)}</b> &middot; ${formatDate(createdAt)}</span>
        <b>${formatPrice(total)}</b>
    </div>
    ${items.map(({name,size,qty})=>`<p class="order-item"><span>${name}</span><span>${size} &times; ${qty}</span></p>`).join("")}
    </div>`;

const loadOrders=async()=>{
    try{
        const orders=await api("/api/orders");
        ordersMsg.textContent="You haven't placed any orders yet.";
        ordersMsg.hidden=orders.length>0;
        ordersList.innerHTML=orders.map(renderOrder).join("");
    }catch(err){
        if(err.status===401){
            logout();
            location.replace("login.html");
            return;
        }
        ordersMsg.textContent="Your orders could not be loaded. Please try again.";
    }
};

//this page is only for logged-in users
if(auth){
    document.getElementById("account-name").textContent=auth.user.name;
    document.getElementById("account-email").textContent=auth.user.email;
    loadOrders();
}else{
    location.replace("login.html");
}

document.getElementById("logout-btn").addEventListener("click",()=>{
    logout();
    location.href="login.html";
});
