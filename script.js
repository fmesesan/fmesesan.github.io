// show a message when the page loads
// alert("Welcome to my CV!");

// change the color of the title when clicked
var title = document.querySelector("h1");
title.onclick = function () {
  title.style.color = "red";
};

// make each section collapsible: clicking its h2 toggles the "collapsed" class
// on the h2 and the "hidden" class on the .section-body (see index.html and styles.css)
document.querySelectorAll("section h2").forEach(function (heading) {
  heading.addEventListener("click", function () {
    heading.classList.toggle("collapsed");
    heading.nextElementSibling.classList.toggle("hidden");
  });
});
