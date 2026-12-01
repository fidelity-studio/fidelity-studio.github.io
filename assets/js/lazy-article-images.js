(function() {
	'use strict';

	function loadImagesInCurrentArticle() {
		var article = document.getElementById(window.location.hash.slice(1));

		if (!article)
			return;

		var images = article.querySelectorAll('img[data-src]');
		for (var i = 0; i < images.length; i++) {
			images[i].src = images[i].getAttribute('data-src');
			images[i].removeAttribute('data-src');
		}
	}

	window.addEventListener('hashchange', loadImagesInCurrentArticle);
	loadImagesInCurrentArticle();
})();
