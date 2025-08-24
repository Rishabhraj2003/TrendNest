// // Wait for DOM to fully load
// document.addEventListener("DOMContentLoaded", function () {
//     // Search Box Functionality
//     const searchInput = document.querySelector(".Search");
//     searchInput.addEventListener("keypress", function (event) {
//         if (event.key === "Enter") {
//             const query = searchInput.value.trim();
//             if (query) {
//                 alert(`Searching for: ${query}`);
//                 // Redirect to a search page (optional)
//                 // window.location.href = `/search?query=${encodeURIComponent(query)}`;
//             } else {
//                 alert("Please enter a search term.");
//             }
//         }
//     });

//     // Scroll-to-Top Button
//     const backToTopButton = document.querySelector(".foot-pannel1 a");
//     backToTopButton.addEventListener("click", function (event) {
//         event.preventDefault();
//         window.scrollTo({ top: 0, behavior: "smooth" });
//     });

//     // Add Hover Effects to Shop Boxes
//     const shopBoxes = document.querySelectorAll(".box");
//     shopBoxes.forEach((box) => {
//         box.addEventListener("mouseenter", function () {
//             box.style.transform = "scale(1.05)";
//             box.style.boxShadow = "0px 4px 10px rgba(0, 0, 0, 0.2)";
//         });
//         box.addEventListener("mouseleave", function () {
//             box.style.transform = "scale(1)";
//             box.style.boxShadow = "none";
//         });
//     });

//     // Dynamic Cart Counter (Simulated)
//     const cartButton = document.querySelector(".Bag a");
//     let cartCount = 0;
//     cartButton.addEventListener("click", function (event) {
//         event.preventDefault();
//         cartCount++;
//         alert(`Added item to cart! Total items: ${cartCount}`);
//         cartButton.textContent = `Cart (${cartCount})`;
//     });
// });








// Wait for DOM to fully load
document.addEventListener("DOMContentLoaded", function () {
    // Search Box Functionality
    const searchInput = document.querySelector(".Search");
    searchInput.addEventListener("keypress", function (event) {
        if (event.key === "Enter") {
            const query = searchInput.value.trim();
            if (query) {
                alert(`Searching for: ${query}`);
                // Redirect to a search results page
                window.location.href = `/search.html?query=${encodeURIComponent(query)}`;
            } else {
                alert("Please enter a search term.");
            }
        }
    });

    // Scroll-to-Top Button
    const backToTopButton = document.querySelector(".foot-pannel1 a");
    backToTopButton.addEventListener("click", function (event) {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Add Hover Effects to Shop Boxes
    const shopBoxes = document.querySelectorAll(".box");
    shopBoxes.forEach((box) => {
        box.addEventListener("mouseenter", function () {
            box.style.transition = "transform 0.3s, box-shadow 0.3s";
            box.style.transform = "scale(1.05)";
            box.style.boxShadow = "0px 4px 15px rgba(0, 0, 0, 0.2)";
        });
        box.addEventListener("mouseleave", function () {
            box.style.transform = "scale(1)";
            box.style.boxShadow = "none";
        });
    });

    // Dynamic Cart Counter
    const cartButton = document.querySelector(".Bag a");
    let cartCount = 0;
    cartButton.addEventListener("click", function (event) {
        event.preventDefault();
        cartCount++;
        alert(`Added item to cart! Total items: ${cartCount}`);
        cartButton.textContent = `Cart (${cartCount})`;
    });

    // Favorites (Wishlist) Functionality
    const wishlistButton = document.querySelector(".WishList a");
    let wishlistCount = 0;
    wishlistButton.addEventListener("click", function (event) {
        event.preventDefault();
        wishlistCount++;
        alert(`Item added to wishlist! Total wishlist items: ${wishlistCount}`);
        wishlistButton.textContent = `Favorites (${wishlistCount})`;
    });

    // Responsive Navigation Menu Toggle
    const navMenu = document.querySelector("nav ul");
    const toggleMenuButton = document.createElement("button");
    toggleMenuButton.textContent = "☰";
    toggleMenuButton.style.fontSize = "1.5rem";
    toggleMenuButton.style.color = "whitesmoke";
    toggleMenuButton.style.background = "transparent";
    toggleMenuButton.style.border = "none";
    toggleMenuButton.style.cursor = "pointer";
    toggleMenuButton.style.marginLeft = "10px";

    // Append toggle button for smaller screens
    const leftNav = document.querySelector(".left");
    leftNav.prepend(toggleMenuButton);

    // Toggle Menu Visibility
    toggleMenuButton.addEventListener("click", function () {
        if (navMenu.style.display === "flex" || navMenu.style.display === "") {
            navMenu.style.display = "none";
        } else {
            navMenu.style.display = "flex";
        }
    });
});





document.addEventListener("DOMContentLoaded", function () {
    // Search Box Functionality
    const searchInput = document.querySelector(".Search");
    const suggestions = [
        { name: "cloths", link: "cloths.html" },
        // { name: "Women", link: "#" },
        // { name: "Kids", link: "#" },
        { name: "Home and Living", link: "#" },
        { name: "Beauty", link: "#" },
        { name: "Studio", link: "#" },
        { name: "Clothes", link: "cloths.html" },
        { name: "Health & Personal Care", link: "#" },
        { name: "Furniture", link: "#" },
        { name: "Mobiles & Gadgets", link: "#" },
        { name: "Cosmetics", link: "#" },
        { name: "Pets", link: "#" },
        { name: "Toys", link: "#" },
        { name: "Discover Fashion Trends", link: "#" },
    ];

    const suggestionBox = document.createElement("div");
    suggestionBox.className = "suggestion-box";
    suggestionBox.style.position = "absolute";
    suggestionBox.style.backgroundColor = "#fff";
    suggestionBox.style.border = "1px solid #ccc";
    suggestionBox.style.width = "14vw";
    suggestionBox.style.zIndex = "1000";
    suggestionBox.style.display = "none";
    searchInput.parentElement.appendChild(suggestionBox);

    searchInput.addEventListener("input", function () {
        const query = searchInput.value.toLowerCase().trim();
        suggestionBox.innerHTML = ""; // Clear previous suggestions
        if (query) {
            const filteredSuggestions = suggestions.filter((item) =>
                item.name.toLowerCase().includes(query)
            );
            if (filteredSuggestions.length > 0) {
                suggestionBox.style.display = "block";
                filteredSuggestions.forEach((item) => {
                    const suggestionItem = document.createElement("div");
                    suggestionItem.textContent = item.name;
                    suggestionItem.style.padding = "5px";
                    suggestionItem.style.cursor = "pointer";
                    suggestionItem.style.borderBottom = "1px solid #eee";
                    suggestionItem.addEventListener("click", function () {
                        window.location.href = item.link;
                    });
                    suggestionBox.appendChild(suggestionItem);
                });
            } else {
                suggestionBox.style.display = "none";
            }
        } else {
            suggestionBox.style.display = "none";
        }
    });

    // searchInput.addEventListener("blur", function () {
    //     setTimeout(() => {
    //         suggestionBox.style.display = "none";
    //     }, 200);
    });

    // Scroll-to-Top Button
    const backToTopButton = document.querySelector(".foot-pannel1 a");
    backToTopButton.addEventListener("click", function (event) {
        event.preventDefault();
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Add Hover Effects to Shop Boxes
    const shopBoxes = document.querySelectorAll(".box");
    shopBoxes.forEach((box) => {
        box.addEventListener("mouseenter", function () {
            box.style.transition = "transform 0.3s, box-shadow 0.3s";
            box.style.transform = "scale(1.05)";
            box.style.boxShadow = "0px 4px 15px rgba(0, 0, 0, 0.2)";
        });
        box.addEventListener("mouseleave", function () {
            box.style.transform = "scale(1)";
            box.style.boxShadow = "none";
        });
    });

    // Dynamic Cart Counter
    const cartButton = document.querySelector(".Bag a");
    let cartCount = 0;
    cartButton.addEventListener("click", function (event) {
        event.preventDefault();
        cartCount++;
        alert(`Added item to cart! Total items: ${cartCount}`);
        cartButton.textContent = `Cart (${cartCount})`;
    });

    // Favorites (Wishlist) Functionality
    const wishlistButton = document.querySelector(".WishList a");
    let wishlistCount = 0;
    wishlistButton.addEventListener("click", function (event) {
        event.preventDefault();
        wishlistCount++;
        alert(`Item added to wishlist! Total wishlist items: ${wishlistCount}`);
        wishlistButton.textContent = `Favorites (${wishlistCount})`;
    });
// });

//  new
// SCROLL-BASED NAVBAR STYLE CHANGE
window.addEventListener("scroll", function () {
    const navbar = document.querySelector("header");
    if (window.scrollY > 20) {
        navbar.classList.add("nav-scrolled");
    } else {
        navbar.classList.remove("nav-scrolled");
    }
});
