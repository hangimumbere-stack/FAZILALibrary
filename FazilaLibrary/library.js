// Get HTML elements
let searchInput = document.getElementById("searchInput");
let searchButton = document.getElementById("searchButton");
let searchMessage = document.getElementById("searchMessage");

// Get all resource cards
let resourceCards = document.querySelectorAll(".resource-card");

// Get all resource categories
let resourceCategories = document.querySelectorAll(".resource-category");

// Search function
function searchResources() {

    let searchValue = searchInput.value.toLowerCase().trim();

    let foundResources = 0;

    // Check every resource card
    resourceCards.forEach(function(card) {

        let resourceName = card.querySelector("h3").textContent.toLowerCase();
        let resourceDescription = card.querySelector("p").textContent.toLowerCase();
        let resourceSubject = card.dataset.subject.toLowerCase();

        if (
            resourceName.includes(searchValue) ||
            resourceDescription.includes(searchValue) ||
            resourceSubject.includes(searchValue)
        ) {
            card.style.display = "block";
            foundResources++;
        } else {
            card.style.display = "none";
        }

    });

    // Show or hide subject headings
    resourceCategories.forEach(function(category) {

        let container = category.nextElementSibling;
        let visibleCards = container.querySelectorAll(
            '.resource-card:not([style*="display: none"])'
        );

        category.style.display =
            visibleCards.length > 0 ? "block" : "none";

    });

    // Display search message
    if (searchValue === "") {
        searchMessage.textContent = "Showing all resources.";
    } else if (foundResources > 0) {
        searchMessage.textContent =
            "Found " + foundResources + " resources.";
    } else {
        searchMessage.textContent = "No matching resources found.";
    }

}

// Search when button is clicked
searchButton.addEventListener("click", searchResources);

// Search when Enter is pressed
searchInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        searchResources();
    }
});

// Get search term from homepage
let urlParams = new URLSearchParams(window.location.search);

let homepageSearch = urlParams.get("search");

if (homepageSearch) {
    searchInput.value = homepageSearch;
    searchResources();
}