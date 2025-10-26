$(document).ready(function() {
  let counter = 3;


  $('#add-item').click(() => $('#item-list').append('<li>New Item ' + counter++ + '</li>'));
  $('#remove-item').click(() => $('#item-list li').last().remove());


  $('#change-img-src').click(() => {
    const img = $('#swap-img');
    const current = img.attr('src');
    if (current.includes('First')) {
      img.attr('src', 'https://shonjy.kz/image/img-e13i52750');
    } else {
      img.attr('src', 'https://sputnik.kz/img/831/03/8310388_0:66:2500:1472_600x0_80_0_0_2192c2fce9bf9105663cc5acfc997a26.jpg');
    }
  });

  $('#change-link').click(() => {
    $('#dynamic-link')
      .attr('href', 'https://wikipedia.org')
      .text('Go to Wikipedia');
  });


  $('#input-name').on('input', function() {
    $('#live-name').text($(this).val());
  });

  $('#input-email').on('input', function() {
    $('#live-email').text($(this).val());
  });
});
