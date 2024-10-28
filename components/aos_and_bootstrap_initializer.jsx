"use client";

import { useEffect } from 'react';
import AOS from 'aos';

const AOSInitializer = () => {
    useEffect(() => {
        import('bootstrap/dist/js/bootstrap.bundle.min.js').then(() => {
            AOS.init({
                duration: 1000,
                easing: "ease-in-out",
                once: true,
                mirror: false,
            });
        });
    }, []);

    return null;
};

export default AOSInitializer;