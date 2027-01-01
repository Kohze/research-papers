(() => {
  const panel = document.querySelector('#tools');
  const buttons = [...panel.querySelectorAll('[data-cat]')];
  const box = panel.querySelector('input');
  const clear = panel.querySelector('.search button');
  const empty = document.querySelector('.empty');
  const status = document.querySelector('#status');
  const norm = s => s.normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g,' ').trim();
  const works = [...document.querySelectorAll('.entry')].map(el => ({
    el, text:norm([el.querySelector('h2').textContent, el.querySelector('p').textContent,
      el.querySelector('.info span:last-child').textContent,el.dataset.field,el.dataset.doi,el.dataset.alias,
      el.querySelector('[data-summary]')?.dataset.summary].join(" "))
  }));
  function render(field) {
    const keys = norm(box.value).split(' ');
    const matches = works.filter(w=>keys.every(word=>w.text.includes(word)));
    buttons.forEach(b => {
      b.setAttribute('aria-pressed',String(field===b.dataset.cat));
      b.querySelector('.count').textContent=matches.filter(w=>b.dataset.cat==='All'||b.dataset.cat===w.el.dataset.field).length;
    });
    let count=0;
    for(const w of works){
      w.el.hidden=!matches.includes(w)||(field!=='All'&&w.el.dataset.field!==field);
      if(!w.el.hidden)count++;
    }
    empty.hidden=count!==0;
    clear.hidden=!box.value;
    status.textContent=count===1?'1 publication':count+' publications';
  }
  function apply(field) {
    const url=new URL(location.href);
    if(field==='All')url.searchParams.delete('subject'); else url.searchParams.set('subject',field);
    if(box.value)url.searchParams.set('q',box.value); else url.searchParams.delete('q');
    if(['#Biology','#Mathematics'].includes(url.hash))url.hash='publications';
    if (location.protocol!=='file:') history.replaceState(null,'',url);
    render(field);
  }
  function initial(){
    const url=new URL(location.href);
    const legacy=['#Biology','#Mathematics'].includes(url.hash);
    const field=legacy?url.hash.slice(1):url.searchParams.get('subject');
    box.value=url.searchParams.get('q')||'';
    render(buttons.some(b=>b.dataset.cat===field)?field:'All');
    if(legacy)document.querySelector('#publications').scrollIntoView();
  }
  const current=()=>buttons.find(b=>b.getAttribute('aria-pressed')==='true').dataset.cat;
  buttons.forEach(b=>b.addEventListener('click',()=>apply(b.dataset.cat)));
  box.addEventListener('input',()=>apply(current()));
  clear.addEventListener('click',()=>{box.value='';apply(current());box.focus()});
  empty.querySelector('button').addEventListener('click',()=>{box.value='';apply('All');box.focus()});
  panel.hidden=false;
  initial();
  addEventListener('hashchange',initial);
  addEventListener('pageshow',initial);
})();
