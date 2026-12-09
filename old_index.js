var motto = document.getElementById("motto")
console.info("l-am gasit");
motto.innerHTML = "Learning <strong> JavaScript </strong> is fun";


// motto.onclick = function () {
//     console.warn("motto clicked");
//     motto.style.color  = "blue";
// }

// motto.onclick = function () {
//     var h2 = document.getElementsByTagName("h2");
//     h2[0].style.color = "green";
// }
//  a doua functie o suprascrie pe prima

motto.addEventListener("click", function(){
     console.warn("motto clicked");
     motto.style.color  = "blue";
})

motto.addEventListener("click", function(){
     var h2 = document.getElementsByTagName("h2");
     h2[0].style.color = "green";
})