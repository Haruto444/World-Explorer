import { createInertiaApp } from '@inertiajs/react';
import { createRoot } from 'react-dom/client';

const pages = import.meta.glob('./Pages/**/*.jsx', {
    eager: true,
});

createInertiaApp({
    resolve: (name) => {
        const page = pages[`./Pages/${name}.jsx`];

        if (!page) {
            throw new Error(`Page not found: ${name}`);
        }

        return page.default;
    },

    // Thin progress bar at the top while a page loads, in the palette's sage.
    progress: {
        color: '#778D7A',
    },

    setup({ el, App, props }) {
        createRoot(el).render(<App {...props} />);
    },
});
