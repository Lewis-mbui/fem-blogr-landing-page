const dropdownToggles = Array.from(document.querySelectorAll('.link--menu-toggle'));
const linksOverlay = document.querySelector('.overlay-header-links');
const navToggler = document.querySelector('.nav-toggler');
const headerNav = document.querySelector('.header__nav');
const headerOverlay = document.querySelector('.header-overlay');
const viewportLock = document.querySelector('.viewport-lock');


function toggleHeaderNav() {
  viewportLock.classList.toggle('active');
  navToggler.classList.toggle('show-close');
  headerNav.classList.toggle('expanded');
  headerOverlay.classList.toggle('active');
}

function collapseAllDropdowns() {
  dropdownToggles.forEach((toggle) => {
    const dropdown = toggle.nextElementSibling;
    toggle.classList.remove('active');
    dropdown.classList.remove('expanded');
  });
}

function collapseDropdown(toggle, dropdown) {
  toggle.classList.remove('active');
  dropdown.classList.remove('expanded');
}

function expandDropdown(toggle, dropdown) {
  toggle.classList.add('active');
  dropdown.classList.add('expanded');
}

dropdownToggles.forEach((toggle) => {
  toggle.addEventListener('click', (e) => {
    const dropdown = toggle.nextElementSibling;
    if (dropdown.classList.contains('expanded'))
      collapseDropdown(toggle, dropdown);
    else {
      collapseAllDropdowns();
      expandDropdown(toggle, dropdown);
    }
  })
});

linksOverlay.addEventListener('click', collapseAllDropdowns);

navToggler.addEventListener('click', toggleHeaderNav);

headerOverlay.addEventListener('click', toggleHeaderNav);