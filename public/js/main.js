/* 氷山の一角ブログ：ナビ開閉・コードコピー・読書進捗・トップへ戻る（jQuery不使用） */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    // モバイル用ナビの開閉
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

    // 記事の読み進みバー（記事ページのみ）
    var article = document.querySelector('article.post');
    var bar = null;
    if (article) {
      bar = document.createElement('div');
      bar.className = 'reading-progress';
      document.body.appendChild(bar);
    }

    // 記事のURLコピー
    document.querySelectorAll('.post-share-copy').forEach(function (button) {
      button.addEventListener('click', function () {
        navigator.clipboard.writeText(location.href).then(function () {
          button.textContent = 'コピーしました';
          setTimeout(function () { button.textContent = 'この記事のURLをコピー'; }, 1500);
        }).catch(function () {
          button.textContent = 'コピーできませんでした';
          setTimeout(function () { button.textContent = 'この記事のURLをコピー'; }, 1500);
        });
      });
    });

    // トップへ戻るボタン
    var toTop = document.createElement('button');
    toTop.type = 'button';
    toTop.className = 'to-top';
    toTop.setAttribute('aria-label', 'ページ上部へ戻る');
    toTop.textContent = '↑';
    document.body.appendChild(toTop);
    toTop.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    var onScroll = function () {
      var y = window.scrollY || document.documentElement.scrollTop;
      toTop.classList.toggle('is-visible', y > 600);
      if (bar && article) {
        var total = article.scrollHeight - window.innerHeight;
        var ratio = total > 0 ? Math.min(1, Math.max(0, (y - article.offsetTop) / total)) : 0;
        bar.style.width = (ratio * 100).toFixed(2) + '%';
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  });
})();
