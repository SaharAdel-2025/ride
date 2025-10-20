// JavaScript for Modal Functionality
const modal = document.getElementById('imageModal');
const modalImg = document.getElementById('modalImage');
const closeBtn = document.querySelector('.close');

// Add click event to all images in product cards
document.querySelectorAll('.product-card img').forEach(img => {
    img.addEventListener('click', function() {
        modal.style.display = 'block';
        modalImg.src = this.src; // Set the modal image to the clicked image's source
    });
});

// Close modal on close button click
closeBtn.addEventListener('click', function() {
    modal.style.display = 'none';
});

// Close modal on background click (outside the image)
modal.addEventListener('click', function(event) {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});

// Close modal on ESC key press
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape' && modal.style.display === 'block') {
        modal.style.display = 'none';
    }
});