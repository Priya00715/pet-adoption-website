function adoptPet(petName) {
    alert("Thank you for choosing " + petName +
          "! ❤️ Please contact us to begin the adoption process.");
}
document.getElementById("adoptionForm").addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value;
    const pet = document.getElementById("pet").value;

    alert("Thank you, " + name + "!\nYour application to adopt " + pet + " has been submitted!");

    this.reset();

});
// Pet search functionality
const searchInput = document.getElementById("searchInput");
const filterSelect = document.getElementById("filterSelect");
const petCards = document.querySelectorAll(".pet-card");

function filterPets() {

    const searchText = searchInput.value.toLowerCase();
    const selectedType = filterSelect.value;

    petCards.forEach(function(card) {

        const petInfo = card.textContent.toLowerCase();

        const matchesSearch = petInfo.includes(searchText);

        const isCat = petInfo.includes("cat");

        const matchesType =
            selectedType === "all" ||
            (selectedType === "cat" && isCat) ||
            (selectedType === "dog" && !isCat);

        if (matchesSearch && matchesType) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }

    });
}

searchInput.addEventListener("input", filterPets);
filterSelect.addEventListener("change", filterPets);