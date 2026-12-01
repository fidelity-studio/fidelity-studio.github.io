(function() {
	'use strict';

	var mapElement = document.getElementById('map');
	var loading = false;
	var initialized = false;

	if (!mapElement)
		return;

	function initializeMap() {
		if (initialized || !window.naver || !window.naver.maps)
			return;

		initialized = true;
		var map = new naver.maps.Map(mapElement, {
			center: new naver.maps.LatLng(37.3142585, 126.8391487),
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
		if (window.location.hash === '#location')
			loadMap();
	}

	window.addEventListener('hashchange', loadWhenLocationOpens);
	loadWhenLocationOpens();
})();
