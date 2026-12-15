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
// ca sa evit asta, trebuie sa imi pun listeneri care sa asculte click-ul pe acel element
// in felul acesta se pot executa ambele lucruri la acel click

motto.addEventListener("click", function(){
     console.warn("motto clicked");
     motto.style.color  = "blue";
})

motto.addEventListener("click", function(){
     var h2 = document.getElementsByTagName("h2");
     h2[0].style.color = "green";
})