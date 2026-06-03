// =========================================
// NAME INPUT
// =========================================

// Name input ko select kiya
let nameInput = document.getElementById("nameInput");

// Name preview ko select kiya
let namePreview = document.getElementById("namePreview");


// Input event lagaya
// Jaise hi user type karega ye function chalega
nameInput.addEventListener("input", function (e) {

  // Input ki value ko preview me show kar diya
  namePreview.textContent = e.target.value;

});



// =========================================
// AGE INPUT
// =========================================

// Age input select kiya
let ageInput = document.getElementById("ageInput");

// Age preview select kiya
let agePreview = document.getElementById("agePreview");


// User type karega to ye chalega
ageInput.addEventListener("input", function (e) {

  // Age ke aage text add kiya
  agePreview.textContent = "Age: " + e.target.value;

});



// =========================================
// BIO INPUT
// =========================================

// Bio textarea select kiya
let bioInput = document.getElementById("bioInput");

// Bio preview select kiya
let bioPreview = document.getElementById("bioPreview");


// Real-time bio update
bioInput.addEventListener("input", function (e) {

  // User ka bio live preview me show hoga
  bioPreview.textContent = e.target.value;

});
bioInput.addEventListener("input", function () {
  previewBio.textContent = bioInput.value || "Your bio will appear here...";
});