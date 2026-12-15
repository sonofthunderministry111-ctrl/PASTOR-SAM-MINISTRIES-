document.getElementById('year').textContent=new Date().getFullYear();
const form=document.getElementById('member-form');
document.getElementById('show-login').addEventListener('click',()=>{form.classList.remove('hidden');form.querySelector('label:first-child').style.display='none';document.getElementById('form-note').textContent='Preview only: secure login is not connected yet.'});
document.getElementById('show-register').addEventListener('click',()=>{form.classList.remove('hidden');form.querySelector('label:first-child').style.display='grid';document.getElementById('form-note').textContent='Preview only: secure registration is not connected yet.'});
form.addEventListener('submit',e=>{e.preventDefault();alert('This is a design preview. Secure accounts are not connected yet.');});
document.querySelectorAll('.demo-form').forEach(f=>f.addEventListener('submit',e=>{e.preventDefault();alert('Preview only. A secure private prayer-request inbox must be connected before use.');}));
document.querySelectorAll('[data-link]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();alert('The ministry administrator must add the official '+a.dataset.link+' Live link first.');}));
