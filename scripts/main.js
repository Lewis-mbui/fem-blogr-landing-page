const dropdownToggles = Array.from(document.querySelectorAll('.link--menu-toggle'));
const linksOverlay = document.querySelector('.overlay-header-links');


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