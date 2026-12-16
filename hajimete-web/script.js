// JavaScriptの見本：ボタンを押すと「ようこそ！」と表示する
const demoButton = document.getElementById("demoButton");
const demoMessage = document.getElementById("demoMessage");

demoButton.addEventListener("click", () => {
  demoMessage.textContent = "ようこそ！";
  demoMessage.classList.remove("show");
  // アニメーションをもう一度再生するため、少し待ってからクラスを付ける
  requestAnimationFrame(() => demoMessage.classList.add("show"));
});
