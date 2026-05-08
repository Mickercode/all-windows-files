// Page Loader — injects RTG logo loader on every page
(function() {
    // Create loader element
    var loader = document.createElement('div');
    loader.className = 'page-loader';
    loader.innerHTML =
        '<img src="/images/RTG_Logo_-removebg-preview.png" alt="" class="page-loader__logo">' +
        '<div class="page-loader__bar"></div>';
    document.body.prepend(loader);

    // Hide loader when page is ready
    function hideLoader() {
        loader.classList.add('loaded');
        setTimeout(function() { loader.remove(); }, 500);
    }

    // Trigger on window load
    if (document.readyState === 'complete') {
        hideLoader();
    } else {
        window.addEventListener('load', hideLoader);
    }

    // Show loader on page transitions (link clicks)
    document.addEventListener('click', function(e) {
        var link = e.target.closest('a');
        if (!link) return;

        var href = link.getAttribute('href');
        if (!href) return;

        // Skip anchors, external links, mailto, tel, javascript, new tabs
        if (href.startsWith('#') ||
            href.startsWith('mailto:') ||
            href.startsWith('tel:') ||
            href.startsWith('http') ||
            href.startsWith('javascript:') ||
            link.target === '_blank' ||
            e.ctrlKey || e.metaKey) {
            return;
        }

        // Skip same page
        if (href === window.location.pathname) return;

        e.preventDefault();

        // Re-create loader for exit transition
        var exitLoader = document.createElement('div');
        exitLoader.className = 'page-loader';
        exitLoader.innerHTML =
            '<img src="/images/RTG_Logo_-removebg-preview.png" alt="" class="page-loader__logo">' +
            '<div class="page-loader__bar"></div>';
        document.body.appendChild(exitLoader);

        // Navigate after short delay for the loader to appear
        setTimeout(function() {
            window.location.href = href;
        }, 300);
    });
})();
