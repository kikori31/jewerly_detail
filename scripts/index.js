const snowGroup = document.querySelector('.snow_g');
for(let i=0; i < 30; i++){
    const snow = document.createElement('span');
    snow.classList.add('snow');
    snow.innerHTML = '<img src="./images/snow02.png" alt="">';

    const size = Math.random() * 17 + 10;
    snow.style.width = size + 'px';

    snow.style.left = Math.random() *100 + '%';
    snow.style.animationDuration = (Math.random() * 6 + 6) + 's';
    snow.style.animationDelay = (Math.random() * 5) + 's';
    
    snowGroup.appendChild(snow);
}