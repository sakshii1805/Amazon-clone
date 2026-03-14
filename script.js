function searchProduct() {

    let input = document.getElementById("searchInput").value.trim();

    if(input !== "") {
        let searchURL = "https://www.amazon.com/s?k=" + encodeURIComponent(input);
        window.location.href = searchURL;
    }

}
document.getElementById("searchInput").addEventListener("keypress", function(event) {

    if (event.key === "Enter") {
        searchProduct();
    }

});