document.addEventListener('DOMContentLoaded', () => { 
    const imageOverlay = document.getElementById('image-overlay');
    const enlargedImg = document.getElementById('enlarged-img');
    const overlayTitle = document.getElementById('overlay-title');
    const overlayDesc = document.getElementById('overlay-desc');
    const closeOverlayBtn = document.getElementById('close-overlay');

    if (!imageOverlay || !enlargedImg) return;

    function openLightbox(imageSrc, title = '', desc = '') {
        if (!imageSrc) return; 
        enlargedImg.src = imageSrc;
        overlayTitle.innerText = title;
        overlayDesc.innerText = desc;
        imageOverlay.classList.add('active'); 
    }

    const clickableImages = document.querySelectorAll('.definition-img, .location-img, .use-img, .benefits-img');

    clickableImages.forEach(img => {
        img.addEventListener('click', function() {
            let titleText = '';
            let descText = '';
            if (this.classList.contains('location-img')) {
                const card = this.closest('.location-card');
                if (card) {
                    const titleElement = card.querySelector('.location-title2');
                    const descElement = card.querySelector('.location-desc');
                    titleText = titleElement ? titleElement.innerText : '';
                    descText = descElement ? descElement.innerText : '';
                }
            } 
            else if (this.classList.contains('use-img')) {
                const row = this.closest('.use-row');
                if (row) {
                    const titleElement = row.querySelector('.use-text h3');
                    const descElement = row.querySelector('.use-text p');
                    titleText = titleElement ? titleElement.innerText : '';
                    descText = descElement ? descElement.innerText : '';
                }
            }
            openLightbox(this.src, titleText, descText);
        });
    });
    if (closeOverlayBtn) {
        closeOverlayBtn.addEventListener('click', function() {
            imageOverlay.classList.remove('active');
        });
    }
    imageOverlay.addEventListener('click', function(e) {
        if (e.target === this || e.target.classList.contains('overlay-content-wrapper')) {
            imageOverlay.classList.remove('active');
        }
    });

});