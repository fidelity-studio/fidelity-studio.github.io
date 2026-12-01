(function() {
	'use strict';

	var mapElement = document.getElementById('map');
	var loading = false;
	var initialized = false;
	var map = null;
	var center = null;
	var layoutTimeout = null;
	var openLayoutDelay = 350;

	if (!mapElement)
		return;

	function initializeMap() {
		if (initialized || !window.naver || !window.naver.maps)
			return;

		initialized = true;
		center = new naver.maps.LatLng(37.3142585, 126.8391487);
		map = new naver.maps.Map(mapElement, {
			center: center,
			zoom: 16,
			minZoom: 13,
			zoomControl: false,
			zoomControlOptions: {
				position: naver.maps.Position.BOTTOM_RIGHT
			}
		});

		new naver.maps.Marker({
			position: new naver.maps.LatLng(37.312544, 126.839270),
			map: map
		});

		scheduleMapLayout(openLayoutDelay);
	}

	function resizeMap() {
		if (!map || !window.naver || !window.naver.maps)
			return;

		var bounds = mapElement.getBoundingClientRect();
		if (!bounds.width || !bounds.height)
			return;

		map.setSize(new naver.maps.Size(
			Math.round(bounds.width),
			Math.round(bounds.height)
		));
		map.setCenter(center);
	}

	function scheduleMapLayout(delay) {
		window.clearTimeout(layoutTimeout);
		layoutTimeout = window.setTimeout(resizeMap, delay);
	}

	function loadMap() {
		if (window.naver && window.naver.maps) {
			initializeMap();
			return;
		}

		if (loading)
			return;

		loading = true;
		var script = document.createElement('script');
		script.src = 'https://oapi.map.naver.com/openapi/v3/maps.js?ncpKeyId=23d3fya48p';
		script.onload = function() {
			loading = false;
			initializeMap();
		};
		script.onerror = function() {
			loading = false;
			mapElement.textContent = '지도를 불러오지 못했습니다. 아래 지도 링크를 이용해 주세요.';
			if (window.console && window.console.error)
				window.console.error('Unable to load the Naver map.');
		};
		document.head.appendChild(script);
	}

	function loadWhenLocationOpens() {
		if (window.location.hash === '#location') {
			loadMap();
			scheduleMapLayout(openLayoutDelay);
		}
	}

	window.addEventListener('hashchange', loadWhenLocationOpens);
	window.addEventListener('resize', function() {
		if (window.location.hash === '#location')
			scheduleMapLayout(150);
	});
	loadWhenLocationOpens();
})();
