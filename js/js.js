console.log('am live');
const toggle_menu = document.querySelector('.menu-toggle');
const menu = document.querySelector('.navbar1 ul');
const logo = document.querySelector('.logo');

toggle_menu.addEventListener('click', function(){
    menu.classList.toggle('active');
    // logo.style.display = 'none';
});