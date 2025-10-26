$(document).ready(function() {
  $('.acc-header').click(function() {
    const body = $(this).next('.acc-body');
    $('.acc-body').not(body).slideUp(300);
    body.slideToggle(300);
  });
});
