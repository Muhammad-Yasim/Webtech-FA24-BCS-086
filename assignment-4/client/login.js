//login page: sends the email and password to POST /api/auth/login and saves the token the server returns
const form=document.getElementById("login-form");
const alertBox=document.getElementById("account-alert");
const submitBtn=document.getElementById("account-submit");
const fromCheckout=new URLSearchParams(location.search).get("next")==="checkout";
const nextPage=fromCheckout?"checkout.html":"account.html";

//already logged in, so there is nothing to do here
if(getAuth())location.replace(nextPage);
document.getElementById("account-note").hidden=!fromCheckout;
document.getElementById("switch-link").href=`register.html${location.search}`;

const showError=(message,input)=>{
    alertBox.textContent=message;
    alertBox.hidden=false;
    form.querySelectorAll("input").forEach(field=>field.classList.toggle("invalid",field===input));
    if(input)input.focus();
};

form.addEventListener("submit",async e=>{
    e.preventDefault();
    const email=form.email.value.trim();
    const password=form.password.value;
    if(!email)return showError("Enter your email",form.email);
    if(!password)return showError("Enter your password",form.password);
    submitBtn.disabled=true;
    submitBtn.textContent="SIGNING IN...";
    try{
        saveAuth(await api("/api/auth/login","POST",{email,password}));
        location.href=nextPage;
    }catch(err){
        showError(err.status?err.message:"Could not reach the server. Please try again.");
        submitBtn.disabled=false;
        submitBtn.textContent="SIGN IN";
    }
});
