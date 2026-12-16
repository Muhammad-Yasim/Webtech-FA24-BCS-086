//register page: creates the account with POST /api/auth/register, the reply has a token so the user is logged in straight away
const form=document.getElementById("register-form");
const alertBox=document.getElementById("account-alert");
const submitBtn=document.getElementById("account-submit");
const nextPage=new URLSearchParams(location.search).get("next")==="checkout"?"checkout.html":"account.html";

//already logged in, so there is nothing to do here
if(getAuth())location.replace(nextPage);
document.getElementById("switch-link").href=`login.html${location.search}`;

const rules={
    firstName:{pattern:/^[A-Za-z][A-Za-z\s'.-]{1,29}$/,message:"First name must be at least 2 letters, with no numbers"},
    lastName:{pattern:/^[A-Za-z][A-Za-z\s'.-]{1,29}$/,message:"Last name must be at least 2 letters, with no numbers"},
    email:{pattern:/^[\w.+-]+@[A-Za-z0-9-]+(\.[A-Za-z0-9-]+)*\.[A-Za-z]{2,}$/,message:"Enter a valid email, like name@example.com"},
    password:{pattern:/^.{6,}$/,message:"Password must be at least 6 characters"}
};

const showError=(message,input)=>{
    alertBox.textContent=message;
    alertBox.hidden=false;
    form.querySelectorAll("input").forEach(field=>field.classList.toggle("invalid",field===input));
    if(input)input.focus();
};

form.addEventListener("submit",async e=>{
    e.preventDefault();
    const invalid=Object.keys(rules).find(field=>!rules[field].pattern.test(form[field].value.trim()));
    if(invalid)return showError(rules[invalid].message,form[invalid]);
    const name=`${form.firstName.value.trim()} ${form.lastName.value.trim()}`;
    submitBtn.disabled=true;
    submitBtn.textContent="CREATING...";
    try{
        saveAuth(await api("/api/auth/register","POST",{name,email:form.email.value.trim(),password:form.password.value}));
        location.href=nextPage;
    }catch(err){
        showError(err.status?err.message:"Could not reach the server. Please try again.",err.status===409?form.email:null);
        submitBtn.disabled=false;
        submitBtn.textContent="CREATE";
    }
});
