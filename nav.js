/* nav.js — ハンバーガーメニューの開閉（“見た目だけ”にしないための最小JS）
   ・aria-expanded を切り替えるのでスクリーンリーダーにも状態が伝わる
   ・メニュー内リンクを押したら閉じる／画面を広げたら開閉状態をリセット
   使い方：<button class="menu-toggle" aria-controls="site-nav" aria-expanded="false">
           <nav id="site-nav" class="nav"> を用意して、このJSを読み込むだけ。 */
(function () {
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  if (!toggle || !nav) return;

  function setOpen(open) {
    toggle.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  }

  toggle.addEventListener('click', function () {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  // メニュー内のリンクを押したら閉じる
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) setOpen(false);
  });

  // PC幅に戻ったら状態をリセット（開きっぱなし防止）
  window.addEventListener('resize', function () {
    if (window.innerWidth > 820) setOpen(false);
  });
})();
