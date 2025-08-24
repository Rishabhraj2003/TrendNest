document.addEventListener("DOMContentLoaded", function () {
    const productName = localStorage.getItem('productName');
    const productDescription = localStorage.getItem('productDescription');
    const productPrice = localStorage.getItem('productPrice');
    const productImage = localStorage.getItem('productImage');

    // Check if the product details are in localStorage
    if (productName && productDescription && productPrice && productImage) {
        document.getElementById('product-name').innerText = productName;
        document.getElementById('product-description').innerText = productDescription;
        document.getElementById('product-price').innerText = productPrice;
        document.getElementById('product-image').src = productImage;  // Set the image source
    } else {
        alert('Error: Product details not found.');
    }

    const confirmButton = document.getElementById("confirm-buy");
    const cancelButton = document.getElementById("cancel-buy");

    // Handle confirm purchase
    confirmButton.addEventListener("click", function () {
        const fullName = document.getElementById("full-name").value;
        const streetAddress = document.getElementById("street-address").value;
        const city = document.getElementById("city").value;
        const zipCode = document.getElementById("zip-code").value;
        const country = document.getElementById("country").value;
        const paymentMethod = document.getElementById("payment-method").value;

        if (!fullName || !streetAddress || !city || !zipCode || !country || !paymentMethod) {
            alert("Please fill in all required fields.");
        } else {
            alert(`Purchase Confirmed!\n\nShipping to: ${fullName}, ${streetAddress}, ${city}, ${zipCode}, ${country}\nPayment Method: ${paymentMethod}`);
        }
    });

    // Handle cancel purchase
    cancelButton.addEventListener("click", function () {
        window.location.href = "cloths.html"; // Redirect to homepage (or previous page)
    });
});

