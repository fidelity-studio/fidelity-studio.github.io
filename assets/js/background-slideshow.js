(function() {
	'use strict';

	var background = document.getElementById('bg');
	var images = [
		'images/room5.jpg',
		'images/room3.jpg',
		'images/balcony.jpg',
		'images/hallway.jpg'
	];
	var layers = [];
	var activeLayer = -1;
	var nextImage = 0;
	var duration = 4000;

	if (!background)
		return;

	for (var i = 0; i < 2; i++) {
		var layer = document.createElement('div');
		layer.className = 'background-slide';
		background.appendChild(layer);
		layers.push(layer);
	}

	function loadNext(remaining) {
		var imageIndex = nextImage;
		var image = new Image();

		nextImage = (nextImage + 1) % images.length;
		image.onload = function() {
			var layerIndex = activeLayer === 0 ? 1 : 0;
			var layer = layers[layerIndex];

			layer.style.backgroundImage = 'url("' + images[imageIndex] + '")';
			if (activeLayer !== -1)
				layers[activeLayer].classList.remove('is-visible');
			activeLayer = layerIndex;

			window.requestAnimationFrame(function() {
				layer.classList.add('is-visible');
			});

			window.setTimeout(function() {
				loadNext(images.length);
			}, duration);
		};
		image.onerror = function() {
			if (window.console && window.console.error)
				window.console.error('Unable to load slideshow image: ' + images[imageIndex]);

			if (remaining > 1)
				loadNext(remaining - 1);
		};
		image.src = images[imageIndex];
	}

	loadNext(images.length);
})();
