$(document).ready(function() {
  console.log("jQuery is ready!");

  $('#change-text').click(function() {
    $('#p1').text('Text changed by jQuery .text()');
    $('.box').html('<strong>Changed using .html()</strong>');
    $('#unique').css({
      'color': 'darkgreen',
      'background-color': '#e0ffe0',
      'padding': '10px'
    });
  });
});
