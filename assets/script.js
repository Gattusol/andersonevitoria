// Contagem regressiva para 27/03/2027. O horário da cerimônia ainda será confirmado.
(function(){
 const target = new Date('2027-03-27T00:00:00-03:00').getTime();
 const el = document.getElementById('countdown');
 if(el){
  function update(){
   let diff = Math.max(0,target-Date.now());
   const vals=[Math.floor(diff/86400000),Math.floor(diff%86400000/3600000),Math.floor(diff%3600000/60000),Math.floor(diff%60000/1000)];
   const labels=['DIAS','HORAS','MINUTOS','SEGUNDOS'];
   el.innerHTML=vals.map((v,i)=>`<div class="count-box"><strong>${String(v).padStart(2,'0')}</strong><span>${labels[i]}</span></div>`).join('');
  }
  update();setInterval(update,1000);
 }
 const form=document.getElementById('rsvp-form');
 if(form) form.addEventListener('submit',e=>{e.preventDefault();const feedback=document.getElementById('rsvp-feedback');if(feedback)feedback.textContent='A estrutura do formulário está pronta. O envio será ativado quando a lista de convidados e a integração com a planilha forem configuradas.';});
})();