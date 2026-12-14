const emailInput=document.querySelector("#email-input");
const message=document.querySelector("#email-message");
const emailRegex=/^[\w.+-]+@[\w-]+(\.[\w-]+)*\.[a-zA-Z]{2,}$/;

emailInput.addEventListener("input",()=>{
    const email=emailInput.value.trim();
    emailInput.classList.remove("valid","invalid");
    message.classList.remove("valid","invalid");

    if(email===""){
        message.textContent="";
        return;
    }

    if(emailRegex.test(email)){
        message.textContent="Valid email address";
        emailInput.classList.add("valid");
        message.classList.add("valid");
    }
    else{
        message.textContent="Please enter a valid email address";
        emailInput.classList.add("invalid");
        message.classList.add("invalid");
    }
});
