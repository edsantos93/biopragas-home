const menu = document.querySelector('.menu-toggle');
const nav = document.querySelector('#navigation');
const closeMenu = () => {
  menu.setAttribute('aria-expanded', 'false');
  menu.querySelector('.sr-only').textContent = 'Abrir menu';
  nav.classList.remove('open');
};
menu.addEventListener('click', () => {
  const open = menu.getAttribute('aria-expanded') !== 'true';
  menu.setAttribute('aria-expanded', String(open));
  menu.querySelector('.sr-only').textContent = open ? 'Fechar menu' : 'Abrir menu';
  nav.classList.toggle('open', open);
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
document.addEventListener('keydown', e => {
  if(e.key === 'Escape' && nav.classList.contains('open')) { closeMenu(); menu.focus(); }
});

const contact = document.querySelector('#contact-dialog');
const contactForm = document.querySelector('#contact-form');
const details = document.querySelector('#service-dialog');
const privacy = document.querySelector('#privacy-dialog');
let lastTrigger;
function openContact({service, region, trigger} = {}) {
  if(service) contactForm.elements.servico.value = service;
  if(region) contactForm.elements.regiao.value = region;
  if(details.open) details.close();
  closeMenu();
  lastTrigger = trigger || lastTrigger;
  contact.showModal();
}
document.querySelectorAll('[data-contact]').forEach(button => button.addEventListener('click', () => {
  openContact({service:button.dataset.choice,region:button.dataset.region,trigger:button});
}));
document.querySelector('#quick-contact').addEventListener('submit', e => {
  e.preventDefault();
  const data = new FormData(e.currentTarget);
  openContact({service:data.get('servico'),region:data.get('regiao'),trigger:e.currentTarget.querySelector('button')});
});
contactForm.addEventListener('submit', e => {
  e.preventDefault();
  const data = new FormData(contactForm);
  const text = `Olá, Bio Pragas! Gostaria de atendimento. Serviço: ${data.get('servico')}. Região: ${data.get('regiao')}. Ambiente: ${data.get('ambiente')}. Vim pela proposta de nova home.`;
  window.open(`https://wa.me/5511972334484?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
});

const serviceData = {
  desentupimento:{title:'Desentupimento e hidrojateamento',description:'Informe onde está o problema e como ele se manifesta. A equipe pode orientar sobre a solução e as condições necessárias para o atendimento.',options:['Desentupimento','Hidrojateamento'],choice:'Desentupimento'},
  pragas:{title:'Controle de pragas',description:'Cada situação merece uma avaliação. Conte qual praga você percebeu, o tipo de ambiente e a região para conversar sobre as possibilidades.',options:['Dedetização','Desratização','Descupinização'],choice:'Dedetização'},
  limpeza:{title:'Limpeza técnica',description:'Fale com a equipe sobre a estrutura, o acesso e a necessidade de limpeza do seu reservatório ou fossa.',options:['Limpeza de caixa d’água','Limpeza de fossa'],choice:'Limpeza de caixa d’água'}
};
let currentService = 'Desentupimento';
document.querySelectorAll('[data-service]').forEach(button => button.addEventListener('click', () => {
  const data = serviceData[button.dataset.service];
  lastTrigger = button;
  currentService = data.choice;
  document.querySelector('#service-title').textContent = data.title;
  document.querySelector('#service-description').textContent = data.description;
  const list = document.querySelector('#service-options');
  list.replaceChildren(...data.options.map(text => { const li = document.createElement('li');li.textContent=text;return li; }));
  details.showModal();
}));
document.querySelector('#service-contact').addEventListener('click', () => openContact({service:currentService}));
document.querySelector('#privacy-open').addEventListener('click', e => {lastTrigger=e.currentTarget;privacy.showModal();});
[contact,details,privacy].forEach(dialog => {
  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', e => {
    if(e.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {if(![contact,details,privacy].some(d=>d.open)) lastTrigger?.focus();});
});
