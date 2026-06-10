let background = document.getElementById('overlay');
let aboutMe = document.getElementById('aboutText');
let myAdvantages = document.getElementById('advantagesList');

aboutMe.onmouseover = function () {
    background.style.display = 'block';
}

aboutMe.onmouseout = function () {
    background.style.display = 'none';
}

myAdvantages.onmouseover = function () {
    background.style.display = 'block';
}

myAdvantages.onmouseout = function () {
    background.style.display = 'none';
}
