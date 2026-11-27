document.documentElement.classList.add('js');
const menu = document.querySelector('.menu');
const nav = document.querySelector('#navlinks');
menu.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); });
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); }));
const resume = document.querySelector('#resume');
const status = document.querySelector('#download-status');
let busy = false;
resume.addEventListener('click', async event => {
  if(event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault(); if(busy) return; busy = true;
  status.textContent = 'Fetching the latest resume…';
  try {
    const response = await fetch(resume.href, {cache:'no-store'});
    if(!response.ok) throw new Error('Resume unavailable');
    const blob = await response.blob();
    if(!(await blob.slice(0,5).text()).startsWith('%PDF-')) throw new Error('Invalid PDF');
    const url = URL.createObjectURL(blob); const a = document.createElement('a');
    a.href=url; a.download='Tal_Katriel_QA_Resume.pdf'; document.body.append(a); a.click(); a.remove();
    setTimeout(()=>URL.revokeObjectURL(url), 60000); status.textContent='Resume download requested.';
  } catch { status.textContent='Direct download unavailable. Opening the resume source instead.'; window.location.assign(resume.href); }
  finally { busy=false; }
});
