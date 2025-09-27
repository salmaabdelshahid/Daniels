let navbar = document.getElementById("navbar");
let about = document.getElementById("about");

window.addEventListener("scroll", function () {
  let aboutTop = about.offsetTop;

  if (window.scrollY >= aboutTop) {
    navbar.classList.add("fixed-nav");
  } else {
    navbar.classList.remove("fixed-nav");
  }
});


let outsideBtn = document.getElementById("outsideBtn");
let insideBtns = document.querySelectorAll(".insideBtn");

insideBtns.forEach(btn => {
  btn.addEventListener("click", function() {
    outsideBtn.click(); 
  });
});


