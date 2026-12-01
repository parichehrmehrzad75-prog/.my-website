//جستجو//

const searchInput = document.querySelector("#searchInput");

const searchBtn = document.querySelector("#searchBtn");

const result = document.querySelector("#result");

searchBtn.addEventListener("click", function() {

    let searchValue = searchInput.value.trim();

    if (searchValue === "") {
        result.innerHTML = "Please enter a flight number!";
    } 
    else {
        result.innerHTML = "Searching for: " + searchValue;
    }

});

// درباره فرودگاه ما //

const aboutLink = document.querySelector("#aboutLink");
const about = document.querySelector("#about");

aboutLink.addEventListener("click", function(event) {
    event.preventDefault(); // جلوگیری از پرش خودکار لینک به بخش مخفی
    about.style.display = "block";
});

//بسته شدن درباره .../
document.body.addEventListener("click", function() {
    about.style.display = "none";
});

//منو همبرگری//

 const menuBtn = document.querySelector("#menuBtn");
const sideMenu = document.querySelector("#sideMenu");
const closeBtn = document.querySelector("#closeBtn");

menuBtn.addEventListener("click", function() {
    sideMenu.style.display = "block";
    sideMenu.style.transform = "translateX(0)";
});

closeBtn.addEventListener("click", function() {
    sideMenu.style.display = "none";
});