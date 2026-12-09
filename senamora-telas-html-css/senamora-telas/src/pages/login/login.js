document.querySelector("#login-form").addEventListener("submit",async e=>{
 e.preventDefault(); const payload=Object.fromEntries(new FormData(e.currentTarget).entries());
 try { const data=await apiRequest("/api/auth/login",{method:"POST",body:JSON.stringify(payload)});
 const token=data?.token || data?.accessToken; if(token)localStorage.setItem("senamora_token",token);
 showMessage("Login realizado!","success"); setTimeout(()=>go("../perfil/perfil.html"),700);
 }catch(err){showMessage(err.message,"error");}
});
