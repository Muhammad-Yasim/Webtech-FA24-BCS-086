const products=["Laptop","Mouse","Keyboard","Monitor","Headphones","Webcam","Printer","Speaker","USB Cable","Hard Drive"];
const searchInput=document.querySelector("#search-input");
const list=document.querySelector("#product-list");

function renderList(items){
    list.innerHTML="";
    if(items.length===0){
        const li=document.createElement("li");
        li.textContent="No products found";
        li.classList.add("empty");
        list.appendChild(li);
        return;
    }
    items.forEach(name=>{
        const li=document.createElement("li");
        li.textContent=name;
        list.appendChild(li);
    });
}
searchInput.addEventListener("input",()=>{
    const query=searchInput.value.trim().toLowerCase();
    const filtered=products.filter(name=>name.toLowerCase().includes(query));
    renderList(filtered);
});
renderList(products);
