// Legacy entry file kept for compatibility.
// Frontend behavior has been split into focused modules under /wwwroot/js/modules.

// Media written on a development machine can point at files that were never
// deployed. Show a neutral placeholder instead of a broken image.
document.addEventListener('error', function (event) {
    var element = event.target;
    if (!element || element.tagName !== 'IMG' || element.dataset.mediaFallback) {
        return;
    }
    element.dataset.mediaFallback = '1';
    element.src = '/images/media-unavailable.svg';
    element.classList.add('media-unavailable');
}, true);
