// Close the native mobile menu after choosing an in-page destination.
const mobileMenu = document.querySelector('.mobile-nav');
if (mobileMenu) {
  mobileMenu.addEventListener('click', (event) => {
    if (event.target.closest('a')) mobileMenu.removeAttribute('open');
  });
}
