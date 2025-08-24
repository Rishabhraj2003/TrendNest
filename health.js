document.addEventListener("DOMContentLoaded", function() {
    const buyButtons = document.querySelectorAll('.buy');

    buyButtons.forEach(button => {
        button.addEventListener('click', function() {
            const productItem = button.closest('.clothing-item');
            const productName = productItem.querySelector('h3').innerText;
            const productDescription = productItem.querySelector('p').innerText;
            const productPrice = productItem.querySelector('.price').innerText;
            const productImage = productItem.querySelector('img').src;  // Get the image source URL

            // Save product details to localStorage
            localStorage.setItem('productName', productName);
            localStorage.setItem('productDescription', productDescription);
            localStorage.setItem('productPrice', productPrice);
            localStorage.setItem('productImage', productImage);  // Save image URL

            // Redirect to the purchase page
            window.location.href = 'buy.html';
        });
    });
});

