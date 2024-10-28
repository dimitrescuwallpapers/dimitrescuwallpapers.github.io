"use client";

import React, { useState, useEffect } from 'react';
import Logo from '@/img/Logo.webp';
import Link from 'next/link';
import Image from 'next/image';

const HomeNavbar = () => {
    const [isNavActive, setIsNavActive] = useState(false);

    const toggleNav = () => {
        setIsNavActive(!isNavActive);
        document.body.classList.toggle('mobile-nav-active', !isNavActive);
    };

    const closeNav = () => {
        setIsNavActive(false);
        document.body.classList.remove('mobile-nav-active');
    };

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (isNavActive) {
                if (!e.target.closest('.mobile-nav-toggle') && !e.target.closest('.navbar')) {
                    closeNav();
                }
            }
        };

        const handleNavLinkClick = () => {
            if (isNavActive) {
                closeNav();
            }
        };

        document.addEventListener('click', handleClickOutside);

        const navLinks = document.querySelectorAll('.navbar a');
        navLinks.forEach(link => {
            link.addEventListener('click', handleNavLinkClick);
        });

        return () => {
            document.removeEventListener('click', handleClickOutside);
            navLinks.forEach(link => {
                link.removeEventListener('click', handleNavLinkClick);
            });
        };
    }, [isNavActive]);

    return (
        <header id="header" className="header d-flex align-items-center fixed-top">
            <div className="container-fluid d-flex align-items-center justify-content-between">
                <Link href="#" className="logo d-flex align-items-center">
                    <Image
                        src={Logo}
                        width={40}
                        height={40}
                        alt="Logo"
                    />
                    <h1 className="nav-heading">Dimitrescu Wallpapers</h1>
                </Link>
                <nav id="navbar" className="navbar mx-auto">
                    <ul>
                        <li>
                            <Link href="/#">Home</Link>
                        </li>
                        <li>
                            <Link href="/gallery">Gallery</Link>
                        </li>
                        <li>
                            <Link href="/model-viewer">Model Viewer</Link>
                        </li>
                        <li>
                            <Link href="/#ai-characters">AI Characters</Link>
                        </li>
                        <li>
                            <Link href="/#stories">Stories</Link>
                        </li>
                        <li>
                            <Link href="/#mods">My Mods</Link>
                        </li>
                        <li>
                            <Link href="/about">About</Link>
                        </li>
                    </ul>
                </nav>
                <div className="header-social-links ms-auto">
                    <a
                        href="https://www.instagram.com/dexbtho/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <i className="bi bi-instagram" />
                    </a>
                    <a
                        href="https://www.facebook.com/profile.php?id=61563851609156"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <i className="bi bi-facebook" />
                    </a>
                    <a
                        href="https://www.youtube.com/@DEXBTHO"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <i className="bi bi-youtube" />
                    </a>
                    <a
                        href="https://www.pinterest.com/DEXBTHO/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >
                        <i className="bi bi-pinterest" />
                    </a>
                </div>
                <i
                    className={`mobile-nav-toggle mobile-nav-show bi bi-list ${isNavActive ? 'd-none' : ''}`}
                    onClick={toggleNav}
                />
                <i
                    className={`mobile-nav-toggle mobile-nav-hide bi bi-x ${isNavActive ? '' : 'd-none'}`}
                    onClick={toggleNav}
                />
            </div>
        </header>
    );
}

export default HomeNavbar;
