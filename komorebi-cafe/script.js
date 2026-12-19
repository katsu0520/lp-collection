(function () {
  var openBtn = document.getElementById('open-reserve-btn');
  var closeBtn = document.getElementById('close-reserve-btn');
  var modal = document.getElementById('reserve-modal');
  var form = document.getElementById('reserve-form');
  var successMsg = document.getElementById('reserve-success');

  openBtn.addEventListener('click', function () {
    modal.hidden = false;
  });
  closeBtn.addEventListener('click', function () {
    modal.hidden = true;
  });
  modal.addEventListener('click', function (e) {
    if (e.target === modal) modal.hidden = true;
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    form.hidden = true;
    successMsg.hidden = false;
  });
})();
