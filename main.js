const linkSection = document.querySelector('.links');
const shareButton = linkSection.querySelector('.share');

shareButton.addEventListener('click', function() {
    // linkSection.style.backgroundColor = getComputedStyle(document.documentElement).getPropertyValue('--very-dark-grayish-blue').trim();
    linkSection.classList.toggle('sharing');
});