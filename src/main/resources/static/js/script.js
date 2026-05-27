(function configureApiFetch() {
    const scriptPath = document.currentScript
        ? new URL(document.currentScript.src).pathname
        : '';
    const marker = '/js/script.js';
    const contextPath = scriptPath.endsWith(marker)
        ? scriptPath.slice(0, -marker.length)
        : '';
    const nativeFetch = window.fetch.bind(window);

    window.fetch = (resource, options = {}) => {
        let nextResource = resource;
        if (typeof resource === 'string' && resource.startsWith('/') && contextPath && !resource.startsWith(`${contextPath}/`)) {
            nextResource = `${contextPath}${resource}`;
        }

        const headers = new Headers(options.headers || {});
        const token = sessionStorage.getItem('authToken') || localStorage.getItem('authToken');
        if (token && !headers.has('Authorization')) {
            headers.set('Authorization', `Bearer ${token}`);
        }

        return nativeFetch(nextResource, {
            ...options,
            headers
        });
    };
})();

const sidebar = document.querySelector('.sidebar');
const mainContent = document.querySelector('.main-content');
const menuEspacio = document.querySelector('.menu-espacio');

if (sidebar && mainContent) {
    sidebar.addEventListener('mouseenter', () => {
        mainContent.classList.add('ml-64');
    });

    sidebar.addEventListener('mouseleave', () => {
        mainContent.classList.remove('ml-64');
    });
}

if (menuEspacio) {
    menuEspacio.addEventListener('mouseenter', () => {
        menuEspacio.classList.remove('items-center');
    });

    menuEspacio.addEventListener('mouseleave', () => {
        menuEspacio.classList.add('items-center');
    });
}
