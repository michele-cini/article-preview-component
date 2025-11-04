const linkSection = document.querySelector('.links');
const shareButton = linkSection.querySelector('.share');

shareButton.addEventListener('click', function() {
    linkSection.classList.toggle('sharing');
});