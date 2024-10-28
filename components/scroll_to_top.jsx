"use client";

import React, { useEffect } from 'react';

const ScrollToTopButton = () => {

    const handleClick = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    };

    useEffect(() => {
        const scrollTopButton = document.querySelector(".scroll-top");

        const handleScroll = () => {
            if (scrollTopButton) {
                window.scrollY > 100
                    ? scrollTopButton.classList.add("active")
                    : scrollTopButton.classList.remove("active");
            }
        };

        window.addEventListener("scroll", handleScroll);
        window.addEventListener("load", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
            window.removeEventListener("load", handleScroll);
        };
    }, []);

    return (
        <div
            className="scroll-top d-flex align-items-center justify-content-center"
            onClick={handleClick} // Use onClick directly on the div
        >
            <i className="bi bi-arrow-up-short" />
        </div>
    );
};

export default ScrollToTopButton;
