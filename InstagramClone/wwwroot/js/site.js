// Legacy entry file kept for compatibility.
// Frontend behavior has been split into focused modules under /wwwroot/js/modules.

// Media written on a development machine can point at files that were never
// deployed. Show a neutral placeholder instead of a broken image.
(function () {
    var placeholder = '/images/media-unavailable.svg';

    function swap(image) {
        if (!image || image.tagName !== 'IMG' || image.dataset.mediaFallback) {
            return;
        }
        image.dataset.mediaFallback = '1';
        image.src = placeholder;
        image.classList.add('media-unavailable');
    }

    document.addEventListener('error', function (event) {
        swap(event.target);
    }, true);

    // Images that failed before this script ran never fire an error we can hear.
    function sweep() {
        Array.prototype.forEach.call(document.images, function (image) {
            if (image.complete && image.naturalWidth === 0) {
                swap(image);
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', sweep);
    } else {
        sweep();
    }
    window.addEventListener('load', sweep);
    setTimeout(sweep, 1500);
})();
