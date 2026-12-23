function searchResources() {

    let searchInput = document.getElementById("searchinput");
    let searchValue = searchInput.value.trim();

    if (searchValue === "") {
        alert("Please enter a subject or resource.");
    } else {
        window.location.href =
            "library.html?search=" + encodeURIComponent(searchValue);
    }

}