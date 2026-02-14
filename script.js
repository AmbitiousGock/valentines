const wrapper = document.getElementById('envelopeWrapper');
const newCard = document.getElementById('newCard');
const galleryCard = document.getElementById('galleryCard');
const bouquetCard = document.getElementById('bouquetCard');

const continueBtn = document.getElementById('continueBtn');
const galleryContinueBtn = document.getElementById('galleryContinueBtn');

let state = 0; 

wrapper.addEventListener('click', () => {
    if (state === 0) {
        wrapper.classList.add('open-flap', 'peek');
        state = 1;
    } else if (state === 1) {
        wrapper.classList.add('full-emerge');
        wrapper.classList.remove('peek');
        state = 2;
    } else if (state === 2) {
        wrapper.classList.add('fade-out');
        setTimeout(() => {
            wrapper.style.display = 'none';
            newCard.classList.add('show-flex');
        }, 800);
        state = 3;
    }
});

continueBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    newCard.classList.remove('show-flex');
    newCard.classList.add('fade-out');
    setTimeout(() => {
        newCard.style.display = 'none';
        galleryCard.classList.add('show-block');
    }, 1000);
});

galleryContinueBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    galleryCard.classList.remove('show-block');
    galleryCard.classList.add('fade-out');
    setTimeout(() => {
        galleryCard.style.display = 'none';
        bouquetCard.classList.add('show-block');
    }, 1000);
});