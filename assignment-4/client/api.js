//talks to our Express API and remembers the login, loaded on every page before the other scripts
const AUTH_KEY="breakoutAuth";

//after register/login the server sends {token,user:{name,email}}, we keep it in localStorage
const getAuth=()=>{
    try{
        const saved=JSON.parse(localStorage.getItem(AUTH_KEY));
        return saved&&saved.token?saved:null;
    }catch(err){
        return null;
    }
};
const saveAuth=auth=>localStorage.setItem(AUTH_KEY,JSON.stringify(auth));
const logout=()=>localStorage.removeItem(AUTH_KEY);

//fetch() for our API: sends JSON, adds the token when logged in and returns the "data" part of the reply
//if the server answers with an error it throws an Error holding the server's message and status code
const api=async(url,method="GET",body)=>{
    const headers={"Content-Type":"application/json"};
    const auth=getAuth();
    if(auth)headers.Authorization=`Bearer ${auth.token}`;
    const res=await fetch(url,{method,headers,body:body?JSON.stringify(body):undefined});
    const json=await res.json();
    if(!res.ok){
        const err=new Error(json.error);
        err.status=res.status;
        throw err;
    }
    return json.data;
};

//short order number from the MongoDB id, e.g. #A8B9C0D1
const orderNumber=id=>`#${id.slice(-8).toUpperCase()}`;
