$(document).ready(function() {

  $('#hide-btn').click(() => $('#effect-par').hide());
  $('#show-btn').click(() => $('#effect-par').show());
  $('#toggle-btn').click(() => $('#effect-par').toggle(400));


  $('#fade-in').click(() => $('#fade-img').fadeIn(500));
  $('#fade-out').click(() => $('#fade-img').fadeOut(500));
  $('#fade-toggle').click(() => $('#fade-img').fadeToggle(500));


  $('#slide-toggle').click(() => $('#slide-panel').slideToggle(400));
});
