document.querySelectorAll('.menu-toggle a').forEach(function (link) {
  link.addEventListener('click', function () {
    var toggle = link.closest('.menu-toggle');
    if (!toggle) return;
    var input = toggle.querySelector('input[type="checkbox"]');
    if (input) input.checked = false;
  });
});
