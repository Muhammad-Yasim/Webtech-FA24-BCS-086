const SHIPPING=200;
const form=document.getElementById("checkout-form");
const alertBox=document.getElementById("co-alert");
const submitBtn=document.getElementById("co-submit");
const summary=document.getElementById("co-summary");

//only logged-in users can place an order, so everyone else is sent to the login page first
const auth=getAuth();
if(auth){
    document.getElementById("email").value=auth.user.email;
}else{
    location.replace("login.html?next=checkout");
}

const money=amount=>`Rs ${amount.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2})}`;
const setText=(id,text)=>document.getElementById(id).textContent=text;

const rules={
    email:{pattern:/^[\w.+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/,empty:"Enter an email",invalid:"Enter a valid email, like name@example.com"},
    firstName:{pattern:/^[A-Za-z][A-Za-z\s'.-]{1,29}$/,empty:"Enter a first name",invalid:"First name must be at least 2 letters, with no numbers"},
    lastName:{pattern:/^[A-Za-z][A-Za-z\s'.-]{1,29}$/,empty:"Enter a last name",invalid:"Last name must be at least 2 letters, with no numbers"},
    address:{pattern:/^(?=.*[A-Za-z])[A-Za-z0-9\s,.'#\/-]{5,100}$/,empty:"Enter an address",invalid:"Enter a valid address, like House 12, Street 4, Gulberg"},
    city:{pattern:/^[A-Za-z][A-Za-z\s.-]{1,39}$/,empty:"Enter a city",invalid:"Enter a valid city name"},
    postal:{pattern:/^\d{5}$/,optional:true,invalid:"Postal code must be 5 digits, like 54000"},
    phone:{pattern:/^(\+92[- ]?|0)3\d{2}[- ]?\d{7}$/,empty:"Enter a phone number",invalid:"Enter a valid mobile number, like 0300-1234567 or +923001234567"}
};

const validateField=input=>{
    const rule=rules[input.name];
    const value=input.value.trim();
    let message="";
    if(!value&&!rule.optional)message=rule.empty;
    else if(value&&!rule.pattern.test(value))message=rule.invalid;
    input.classList.toggle("invalid",message!=="");
    input.setAttribute("aria-invalid",message!=="");
    input.parentElement.querySelector(".error").textContent=message;
    return message==="";
};

const showAlert=message=>{
    alertBox.textContent=message;
    alertBox.hidden=false;
};

const renderSummary=()=>{
    const items=getCart();
    const shipping=items.length?SHIPPING:0;
    const total=getTotal()+shipping;
    document.getElementById("sum-items").innerHTML=items.length?items.map(({name,image,size,color,qty,price})=>`<div class="sum-item">
    <div class="sum-thumb"><img src="${image}" alt="${name}"><span class="sum-qty">${qty}</span></div>
    <div class="sum-info"><p>${name}</p><p class="sum-meta">${size} / ${color}</p></div>
    <span class="sum-price">${money(price*qty)}</span>
    </div>`).join(""):`<p class="sum-empty">Your bag is empty. <a href="index.html">Continue shopping</a></p>`;
    setText("sum-count",`${getCount()} ${getCount()===1?"item":"items"}`);
    setText("sum-subtotal",money(getTotal()));
    setText("sum-shipping",money(shipping));
    setText("sum-total",money(total));
    setText("toggle-total",money(total));
};

//sends the bag and delivery details to POST /api/orders, the server saves the order for the logged-in user
const placeOrder=customer=>api("/api/orders","POST",{items:getCart().map(({id,size,qty})=>({id,size,qty})),customer});


const showSuccess=({_id,customer,total})=>{
    form.hidden=true;
    setText("success-name",customer.firstName);
    setText("order-id",orderNumber(_id));
    setText("success-email",customer.email);
    setText("success-total",money(total));
    document.getElementById("co-success").hidden=false;
    window.scrollTo({top:0,behavior:"smooth"});
};

form.addEventListener("submit",async e=>{
    e.preventDefault();
    const fields=[...form.querySelectorAll("[data-validate]")];
    const results=fields.map(validateField);
    const firstInvalid=fields.find((field,i)=>!results[i]);
    if(firstInvalid){
        showAlert("Please correct the highlighted fields before completing your order.");
        firstInvalid.focus();
        return;
    }
    if(getCart().length===0){
        showAlert("Your bag is empty. Add a product before completing your order.");
        return;
    }
    alertBox.hidden=true;
    submitBtn.disabled=true;
    submitBtn.textContent="Processing...";
    const customer=Object.fromEntries([...new FormData(form)].map(([key,value])=>[key,value.trim()]));
    try{
        const order=await placeOrder(customer);
        console.log("Order placed:",order);
        clearCart();
        showSuccess(order);
    }catch(err){
        if(err.status===401){
            logout();
            location.href="login.html?next=checkout";
            return;
        }
        showAlert(err.status?err.message:"Could not reach the server. Please try again.");
        submitBtn.disabled=false;
        submitBtn.textContent="Complete order";
    }
});

document.getElementById("logout-link").addEventListener("click",e=>{
    e.preventDefault();
    logout();
    location.href="login.html?next=checkout";
});

form.addEventListener("input",e=>{
    if(e.target.classList.contains("invalid"))validateField(e.target);
});


form.addEventListener("focusout",e=>{
    if(e.target.matches("[data-validate]")&&e.target.value.trim())validateField(e.target);
});




document.getElementById("summary-toggle").addEventListener("click",e=>{
    const open=summary.classList.toggle("open");
    e.currentTarget.setAttribute("aria-expanded",open);
});


renderSummary();