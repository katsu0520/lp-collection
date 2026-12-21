(function () {
  var openBtn = document.getElementById('open-reserve-btn');
  var closeBtn = document.getElementById('close-reserve-btn');
  var doneBtn = document.getElementById('done-reserve-btn');
  var modal = document.getElementById('reserve-modal');
  var form = document.getElementById('reserve-form');
  var intro = document.getElementById('reserve-intro');
  var successMsg = document.getElementById('reserve-success');

  // 閉じるときは、次に開いたとき予約フォームから始まるよう元に戻す
  function closeModal() {
    modal.hidden = true;
    form.reset();
    form.hidden = false;
    intro.hidden = false;
    successMsg.hidden = true;
  }

  openBtn.addEventListener('click', function () {
    modal.hidden = false;
  });
  closeBtn.addEventListener('click', closeModal);
  doneBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', function (e) {
    if (e.target === modal) closeModal();
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    form.hidden = true;
    intro.hidden = true;
    successMsg.hidden = false;
    doneBtn.focus();
  });
})();

var dateInput = document.getElementById('reserve-date');
var now = new Date();
var pad = function (n) { return String(n).padStart(2, '0'); };
dateInput.min = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate());
