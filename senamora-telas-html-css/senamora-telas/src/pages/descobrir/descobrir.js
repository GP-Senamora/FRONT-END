let people=[], index=0;
function render(){const p=people[index];const el=document.querySelector("[data-person]");if(!p){el.innerHTML='<div class="photo-placeholder">♡</div><h2>Não há mais perfis por enquanto</h2>';return;}el.innerHTML=`<div class="photo-placeholder">♡</div><h2>${p.nome||"Pessoa"}</h2><p>${p.bio||""}</p>`;}
(async()=>{try{const data=await apiRequest("/api/discover");people=Array.isArray(data)?data:(data.content||[]);render();}catch(e){showMessage("Não foi possível carregar perfis: "+e.message,"error");}})();
async function vote(kind){const p=people[index];if(!p)return;try{await apiRequest(`/api/discover/${p.id}/${kind}`,{method:"POST"});index++;render();}catch(e){showMessage(e.message,"error");}}
document.querySelector("#like").addEventListener("click",()=>vote("like"));document.querySelector("#pass").addEventListener("click",()=>vote("pass"));
