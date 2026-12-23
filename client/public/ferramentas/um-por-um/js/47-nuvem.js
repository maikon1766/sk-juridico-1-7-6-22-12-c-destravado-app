/* 47-nuvem (22/12-J) · ☁️ BACKUP DE TUDO + GITHUB
   22/12-J: o backup BAIXADO leva TUDO: conversas, cérebro, ajustes, prontos, rascunho, o projeto, as CONVERSÕES
   e — se você marcar — 🔑 as chaves de IA, o token do GitHub e o código do terminal, TRANCADOS COM SENHA
   (AES-GCM; sem a senha ninguém lê). Na NUVEM (GitHub) os segredos nunca vão.
   💾 Backup completo: conversas, 🧠 cérebro, ajustes, prontos, 📝 rascunho, preferências (e o projeto aberto, se quiser).
   ☁️ GitHub: manda o backup (e cada conversa como .md legível) para um repositório SEU (de preferência PRIVADO) e puxa de volta.
   🔐 As CHAVES de IA e o token NUNCA vão para o backup nem para o GitHub — ficam só neste aparelho.
   Importar SOMA ao que já tem: nada é apagado. */
(function(U){'use strict';
const CHAVES_FORA=['upu-gh'];             // nunca sai do aparelho
const ghTok=()=>{try{return localStorage.getItem('upu-gh')||''}catch(e){return''}};
const repoBk=()=>{try{return localStorage.getItem('upu-nuvem-repo')||''}catch(e){return''}};
const b64=s=>{const u=new TextEncoder().encode(s);let b='';for(let i=0;i<u.length;i+=0x8000)b+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(b)};
const deb64=b=>{const s=atob(String(b).replace(/\s+/g,'')),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return new TextDecoder().decode(u)};
async function juntar(comProjeto){
  const ls={};try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/^upu-/.test(k)&&!CHAVES_FORA.includes(k))ls[k]=localStorage.getItem(k)}}catch(e){}
  // tira as chaves de IA de dentro dos ajustes
  if(ls['upu-ia']){try{const c=JSON.parse(ls['upu-ia']);delete c.chaves;ls['upu-ia']=JSON.stringify(c)}catch(e){delete ls['upu-ia']}}
  const d={app:'sk-um-por-um',tipo:'backup-completo',versao:U.versao,quando:new Date().toISOString(),preferencias:ls,
    conversas:await U.ler('upu-conversas').catch(()=>null)||{},cerebro:await U.ler('upu-cerebro').catch(()=>null)||[]};
  if(comProjeto&&U.proj&&U.proj.nome)d.projeto=U.proj;
  if(comProjeto&&U.conv&&Object.keys(U.conv).length)d.conversoes=U.conv;   // 22/12-J: as partes já convertidas
  return d}
/* ---------- 🔑 segredos com senha (só no arquivo baixado) ---------- */
const SEG_LS=['upu-gh','sk_term_token'];
function segredosAtuais(){const s={};SEG_LS.forEach(k=>{try{const v=localStorage.getItem(k);if(v)s[k]=v}catch(e){}});try{const c=JSON.parse(localStorage.getItem('upu-ia')||'{}').chaves;if(c&&Object.keys(c).length)s.chavesIA=c}catch(e){}return s}
async function chaveDaSenha(senha,sal){const base=await crypto.subtle.importKey('raw',new TextEncoder().encode(senha),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',salt:sal,iterations:200000,hash:'SHA-256'},base,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
const paraB64=u=>{let b='';u=new Uint8Array(u);for(let i=0;i<u.length;i+=0x8000)b+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(b)},deB64u=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function trancar(obj,senha){const sal=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));const k=await chaveDaSenha(senha,sal);const c=await crypto.subtle.encrypt({name:'AES-GCM',iv},k,new TextEncoder().encode(JSON.stringify(obj)));return{como:'AES-GCM+PBKDF2-200000',sal:paraB64(sal),iv:paraB64(iv),dados:paraB64(c),itens:Object.keys(obj)}}
async function destrancar(t,senha){const k=await chaveDaSenha(senha,deB64u(t.sal));const p=await crypto.subtle.decrypt({name:'AES-GCM',iv:deB64u(t.iv)},k,deB64u(t.dados));return JSON.parse(new TextDecoder().decode(p))}
async function aplicarSegredos(t){if(!t||!t.dados)return '';for(let i=0;i<3;i++){const s=prompt((i?'❌ Senha errada. ':'')+'🔑 Este backup tem as chaves e o token trancados. Digite a senha do backup (ou Cancelar para pular as chaves):');if(s==null)return ' (chaves puladas)';
  try{const o=await destrancar(t,s);SEG_LS.forEach(k=>{if(o[k])try{localStorage.setItem(k,o[k])}catch(e){}});if(o.chavesIA){const a=JSON.parse(localStorage.getItem('upu-ia')||'{}');a.chaves=Object.assign({},a.chaves||{},o.chavesIA);localStorage.setItem('upu-ia',JSON.stringify(a))}return ' + 🔑 chaves e token de volta'}catch(e){}}return ' (senha errada: chaves não voltaram)'}
async function aplicar(d){
  if(!d||d.app!=='sk-um-por-um')throw new Error('não é um backup do Um por Um');
  const conv=await U.ler('upu-conversas').catch(()=>null)||{};let nc=0;Object.entries(d.conversas||{}).forEach(([id,c])=>{if(!conv[id]){conv[id]=c;nc++}else if((c.msgs||[]).length>(conv[id].msgs||[]).length){conv[id]=c;nc++}});await U.guardar('upu-conversas',conv);
  const cb=await U.ler('upu-cerebro').catch(()=>null)||[];(d.cerebro||[]).forEach(n=>{if(!cb.find(x=>x.id===n.id))cb.push(n)});await U.guardar('upu-cerebro',cb);
  Object.entries(d.preferencias||{}).forEach(([k,v])=>{if(CHAVES_FORA.includes(k))return;try{if(k==='upu-ia'){const atual=JSON.parse(localStorage.getItem('upu-ia')||'{}'),novo=JSON.parse(v);novo.chaves=atual.chaves||{};localStorage.setItem(k,JSON.stringify(Object.assign(atual,novo)))}else if(k==='upu-rascunho'){const a=JSON.parse(localStorage.getItem(k)||'{}'),n=JSON.parse(v);a.arquivos=Object.assign({},n.arquivos,a.arquivos);a.base=Object.assign({},n.base,a.base);localStorage.setItem(k,JSON.stringify(a))}else if(localStorage.getItem(k)==null)localStorage.setItem(k,v)}catch(e){}});
  if(d.projeto&&d.projeto.nome&&(!U.proj||!U.proj.nome||U.proj.nome===d.projeto.nome||confirm('O backup tem o projeto "'+d.projeto.nome+'". Abrir ele no lugar do atual?'))){U.proj=d.projeto;if(d.conversoes)U.conv=Object.assign({},d.conversoes,U.conv&&U.proj.nome===d.projeto.nome?U.conv:{});await U.guardar('proj',U.proj);await U.guardar('conv',U.conv||{})}
  aplicar.extra=d.segredos?await aplicarSegredos(d.segredos):'';
  return nc}
const baixar=(nome,blob)=>{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=nome;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),4000)};
async function gh(caminho,op){const t=ghTok();if(!t)throw new Error('ponha o token do GitHub em 📁 Projeto (fica só no aparelho)');
  const r=await fetch('https://api.github.com'+caminho,Object.assign({},op,{headers:Object.assign({'Accept':'application/vnd.github+json','Authorization':'Bearer '+t},op&&op.body?{'Content-Type':'application/json'}:{})}));
  if(r.status===404&&(!op||!op.method||op.method==='GET'))return null;
  if(!r.ok){const j=await r.json().catch(()=>({}));throw new Error('GitHub '+r.status+': '+(j.message||'')+(r.status===401?' (token vencido ou errado)':r.status===403?' (o token não tem permissão de escrever)':''))}return r.json()}
async function mandar(repo,caminho,texto,msg){const atual=await gh('/repos/'+repo+'/contents/'+caminho.split('/').map(encodeURIComponent).join('/'));
  return gh('/repos/'+repo+'/contents/'+caminho.split('/').map(encodeURIComponent).join('/'),{method:'PUT',body:JSON.stringify({message:msg,content:b64(texto),sha:atual&&atual.sha||undefined})})}
const slug=s=>String(s||'conversa').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^\w-]+/g,'-').replace(/^-+|-+$/g,'').slice(0,50)||'conversa';
function convMd(c){return '# '+(c.titulo||'Conversa')+'\n\n_'+new Date(c.quando||Date.now()).toLocaleString('pt-BR')+'_\n\n'+(c.msgs||[]).map(m=>'### '+(m.role==='user'?'🙋 Você':'🤖 IA')+'\n\n'+m.content).join('\n\n')+'\n'}
function abrir(){let w=document.getElementById('nuvem-painel');if(w)w.remove();
  w=document.createElement('div');w.id='nuvem-painel';w.style.cssText='position:fixed;inset:0;z-index:80;background:var(--p);color:var(--fg);display:flex;flex-direction:column';
  w.innerHTML='<div class="lin" style="padding:8px;justify-content:space-between;border-bottom:1px solid var(--l);margin:0"><b>☁️ Backup de tudo</b><button class="bt mini" data-x>✕</button></div><div style="flex:1;overflow:auto;padding:10px">'+
   '<p class="m" style="margin-top:0">Leva: conversas, 🧠 cérebro, ajustes, prontos, 📝 rascunho, preferências, o projeto aberto e as conversões.</p>'+
   '<label class="m" style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="nv-proj" checked style="width:auto"> levar o projeto aberto e as conversões</label>'+
   '<label class="m" style="display:flex;gap:6px;align-items:center"><input type="checkbox" id="nv-seg" checked style="width:auto"> 🔑 levar as chaves de IA, o token do GitHub e o código do terminal — <b>trancados com senha</b>, só no arquivo baixado (na nuvem nunca vão)</label>'+
   '<h3>💾 No aparelho</h3><div class="lin"><button class="bt f" data-exp>⬇ Baixar backup completo</button><label class="bt" style="cursor:pointer">📂 Importar backup<input type="file" id="nv-imp" accept=".json" hidden></label></div>'+
   '<h3>☁️ No GitHub</h3><p class="m">Use um repositório <b>seu e PRIVADO</b> (ex.: <code>seu-nome/meus-backups</code>). O token é o mesmo do 📁 Projeto ('+(ghTok()?'✅ guardado':'❌ falta pôr')+').</p>'+
   '<input id="nv-repo" placeholder="dono/repositorio" value="'+U.esc(repoBk())+'">'+
   '<div class="lin"><button class="bt f" data-up>☁️⬆ Mandar backup</button><button class="bt" data-down>☁️⬇ Puxar backup</button><button class="bt" data-conv>💬⬆ Mandar a conversa aberta (.md)</button></div>'+
   '<div id="nv-lista"></div><p class="m" id="nv-st"></p></div>';
  document.body.appendChild(w);const st=t=>{w.querySelector('#nv-st').textContent=t};
  const repo=()=>{const v=w.querySelector('#nv-repo').value.trim().replace(/^https?:\/\/github\.com\//,'').replace(/\.git$/,'').replace(/\/+$/,'');if(!/^[\w.-]+\/[\w.-]+$/.test(v))throw new Error('escreva o repositório assim: dono/nome');try{localStorage.setItem('upu-nuvem-repo',v)}catch(e){}return v};
  w.onclick=async e=>{const b=e.target.closest('button');if(!b)return;
   try{
    if(b.dataset.x!==undefined)return w.remove();
    if(b.dataset.exp!==undefined){const d=await juntar(w.querySelector('#nv-proj').checked);
      if(w.querySelector('#nv-seg').checked){const seg=segredosAtuais();if(Object.keys(seg).length){const s1=prompt('🔑 Crie uma SENHA para trancar as chaves neste backup (guarde ela! sem a senha as chaves não voltam):');if(!s1)return st('Cancelado. (Para baixar sem as chaves, desmarque o 🔑.)');if(prompt('Repita a senha:')!==s1)return st('❌ As senhas não batem. Tente de novo.');d.segredos=await trancar(seg,s1)}}baixar('um-por-um-backup-'+new Date().toISOString().slice(0,16).replace(/[:T]/g,'-')+'.json',new Blob([JSON.stringify(d,null,1)],{type:'application/json'}));return st('⬇ Backup baixado: '+Object.keys(d.conversas).length+' conversa(s)'+(d.projeto?' + projeto':'')+(d.conversoes?' + conversões':'')+(d.segredos?' + 🔑 chaves trancadas':'')+'.')}
    if(b.dataset.up!==undefined){const r=repo();st('⏳ mandando…');const d=await juntar(w.querySelector('#nv-proj').checked),txt=JSON.stringify(d,null,1),q=new Date().toISOString().slice(0,16).replace(/[:T]/g,'-');
      await mandar(r,'sk-um-por-um/backup-'+q+'.json',txt,'backup Um por Um '+q);await mandar(r,'sk-um-por-um/ultimo.json',txt,'backup Um por Um (último)');
      return st('✅ Backup no GitHub: sk-um-por-um/backup-'+q+'.json ('+Object.keys(d.conversas).length+' conversa(s)). Chaves NÃO foram.')}
    if(b.dataset.down!==undefined){const r=repo();st('⏳ procurando backups…');const l=await gh('/repos/'+r+'/contents/sk-um-por-um');if(!l||!l.length)return st('Nenhum backup nesse repositório ainda.');
      const bk=l.filter(x=>/\.json$/.test(x.name)).sort((a,b)=>b.name.localeCompare(a.name));
      w.querySelector('#nv-lista').innerHTML='<p class="m">Toque no que quer puxar (soma ao que já tem):</p>'+bk.slice(0,30).map(x=>'<div class="lin" style="margin:2px 0"><button class="bt mini" data-puxar="'+U.esc(x.path)+'">☁️⬇ '+U.esc(x.name)+'</button></div>').join('');return st('')}
    if(b.dataset.puxar){const r=repo();st('⏳ puxando…');const f=await gh('/repos/'+r+'/contents/'+b.dataset.puxar.split('/').map(encodeURIComponent).join('/'));const d=JSON.parse(deb64(f.content));const n=await aplicar(d);st('✅ Puxado: '+n+' conversa(s) nova(s)/maior(es)'+(aplicar.extra||'')+'. Recarregando…');return setTimeout(()=>location.reload(),1200)}
    if(b.dataset.conv!==undefined){const r=repo();const c=U.ia&&U.ia.conversaAberta&&U.ia.conversaAberta();if(!c||!(c.msgs||[]).length)return st('Abra uma conversa com mensagens primeiro.');st('⏳ mandando…');const nome='sk-um-por-um/conversas/'+slug(c.titulo)+'.md';await mandar(r,nome,convMd(c),'conversa: '+(c.titulo||''));return st('✅ Conversa no GitHub: '+nome)}
   }catch(er){st('❌ '+(/Failed to fetch/.test(er.message)?'sem internet (confira o Wi-Fi)':er.message))}};
  w.querySelector('#nv-imp').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{const n=await aplicar(JSON.parse(await f.text()));st('✅ Importado: '+n+' conversa(s)'+(aplicar.extra||'')+'. Recarregando…');setTimeout(()=>location.reload(),1200)}catch(er){st('❌ '+er.message)}}}
U.nuvem={abrir,juntar,aplicar};
})(window.U);
