const btnMenu = document.getElementById('btnMenu');



const navMenu= document.getElementById('nav-menu');





btnMenu.addEventListener('click', () =>{
//alert('clicou')
navMenu.classList.toggle('show')
});



window.addEventListener('click', (e) =>{
    if(!btnMenu.contains(e.target))
        navMenu.classList.remove('show')
})