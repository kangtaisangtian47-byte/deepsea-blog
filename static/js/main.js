/* 氷山の一角ブログ：ナビ開閉とコードコピーだけの軽量スクリプト（jQuery不使用） */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    // モバイル用ナビの開閊
    var toggle = document.querySelector('.site-nav-toggle');
    var nav = document.getElementById('site-nav');
    if (toggle && nav) {
      toggle.addEventListener('click', function () {
        var open = nav.classList.toggle('open');
        toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      });
    }

    // コードブロックにコピーボタンを付ける
    document.querySelectorAll('.highlight').forEach(function (block) {
      var code = block.querySelector('code[data-lang]');
      if (!code || !navigator.clipboard) return;
      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'copyCodeButton';
      button.textContent = 'コピー';
      block.appendChild(button);
      button.addEventListener('click', function () {
        var clone = code.cloneNode(true);
        clone.querySelectorAll('.ln').forEach(function (ln) { ln.remove(); });
        var text = clone.textContent.split('\n').map(function (l) { return l.trim(); }).join('\n');
        navigator.clipboard.writeText(text).then(function () {
          button.textContent = 'コピーしました';
          setTimeout(function () { button.textContent = 'コピー'; }, 1500);
        }).catch(function () {
          button.textContent = '失敗しました';
          setTimeout(function () { button.textContent = 'コピー'; }, 1500);
        });
      });
    });
  });
})();
