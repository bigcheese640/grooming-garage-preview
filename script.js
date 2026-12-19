document.getElementById('form').addEventListener('submit', function (e) {
  e.preventDefault();
  var f = this.elements;
  var v = function (n) { return f[n].value.trim() || '-'; };
  var msg = 'Hi Louise, I\'d like to request a groom.\n\n' +
    'Dog: ' + v('dog') + '\n' +
    'Breed: ' + v('breed') + '\n' +
    'Needs: ' + f.need.value + '\n' +
    'Good to know: ' + v('know') + '\n' +
    'Preferred days: ' + v('days') + '\n\nThanks!';
  window.open('https://wa.me/447982144177?text=' + encodeURIComponent(msg), '_blank', 'noopener');
});
