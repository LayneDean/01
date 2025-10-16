document.addEventListener('DOMContentLoaded', () => {
    const sliderImages = document.querySelectorAll('.slider img');
    let currentImageIndex = 0;

    if (sliderImages.length > 0) {
        // Set the first image as active
        sliderImages[currentImageIndex].classList.add('active');

        // Function to change the slide
        const changeSlide = () => {
            // Remove active class from the current image
            sliderImages[currentImageIndex].classList.remove('active');

            // Increment index and loop back if necessary
            currentImageIndex = (currentImageIndex + 1) % sliderImages.length;

            // Add active class to the new image
            sliderImages[currentImageIndex].classList.add('active');
        };

        // Change slide every 5 seconds
        setInterval(changeSlide, 5000);
    }
});