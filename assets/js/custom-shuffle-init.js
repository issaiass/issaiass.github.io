
	var ImageDemo = (function($, imagesLoaded) {

	var $projectsContainer = $('.list-items-container'),
		$imgs = $projectsContainer.find('img'),
		imgLoad,

	init = function() {
		imgLoad = new imagesLoaded($imgs.get());
		imgLoad.on('always', onAllImagesFinished);
	},

	onAllImagesFinished = function(instance) {

		// Adds visibility: visible;
		$projectsContainer.addClass('images-loaded');

		// Initialize shuffle
		$projectsContainer.shuffle({
			itemSelector: '.list-item',
			delimeter: ' '
		});

		// Arriving from the Project Types menu (?type=...)
		var type = (window.location.search.match(/[?&]type=([a-z-]+)/) || [])[1];
		if (type && $('#filter li[data-group="' + type + '"]').length) {
			$('#filter li[data-group="' + type + '"]').trigger('click');
			$('html, body').scrollTop($('#filter').offset().top - 90);
		}

	};

	return {
		init: init
	};

	}( jQuery, window.imagesLoaded ));

	$(document).ready(function() {
		ImageDemo.init();
	});