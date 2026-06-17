let imageOne = document.getElementById('img-1');
let imageTwo = document.getElementById('img-2');
let imageThree = document.getElementById('img-3');
let buttonOne = document.getElementById('button-one');
let buttonTwo = document.getElementById('button-two');
let buttonThree = document.getElementById('button-three');


buttonOne.addEventListener('click', function() {
    imageOne.style.display = 'flex';
    imageTwo.style.display = 'none';
    imageThree.style.display = 'none';
});

buttonTwo.addEventListener('click', function() {
    imageTwo.style.display = 'flex';
    imageOne.style.display = 'none';
    imageThree.style.display = 'none';
});

buttonThree.addEventListener('click', function() {
    imageThree.style.display = 'flex';
    imageTwo.style.display = 'none';
    imageOne.style.display = 'none';
});