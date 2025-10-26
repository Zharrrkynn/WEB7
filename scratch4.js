$(document).ready(function() {
  $('#animate-basic').click(() => {
    $('#box').animate({width: '150px', height: '150px', left: '100px'}, 600);
  });

  $('#animate-seq').click(() => {
    $('#box')
      .animate({left: '200px'}, 500)
      .animate({top: '100px'}, 500)
      .animate({width: '50px', height: '50px'}, 500)
      .animate({left: '0', top: '0', width: '80px', height: '80px'}, 500);
  });

  $('#animate-combined').click(() => {
    $('#box').animate({
      opacity: 0.5,
      width: '200px',
      height: '200px',
      left: '150px'
    }, 800);
  });
});
