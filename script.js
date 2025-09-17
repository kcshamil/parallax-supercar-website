let fire = document.getElementById('fire');
let firer = document.getElementById('firer');

// let firer = document.getElementById('firer');


window.addEventListener('scroll', () => {
    let value = window.scrollY;
    // Use transform instead of margin
    fire.style.transform = `translateX(${value * 1.5}px)`;
    firer.style.transform = `translateX(${value * -1.5}px)`;
    // firer.style.transform = `translateY(${value * 0.5}px)`;

});
