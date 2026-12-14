const qtyEl=document.querySelector("#qty");
const minusBtn=document.querySelector("#minus-btn");
const plusBtn=document.querySelector("#plus-btn");

let qty=1;
function render(){
    qtyEl.textContent=qty;
    minusBtn.disabled=qty<=1;
}
plusBtn.addEventListener("click",()=>{
    qty++;
    render();
});
minusBtn.addEventListener("click",()=>{
    if(qty>1){
        qty--;
    }
    render();
});
render();
