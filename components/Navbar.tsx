'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Projects', path: '/projects' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <nav
            className={`fixed w-full top-0 z-50 transition-all duration-300 ${isScrolled ? 'glass-nav shadow-sm py-2' : 'bg-transparent py-4'
                }`}
        >
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <div className="flex-shrink-0 flex items-center">
                        <Link
                            href="/"
                            className="flex items-center group transition-transform duration-300 hover:scale-105"
                        >
                            <Image
                                src="/tmlogoeng.png"
                                alt="Tesefa Mender Logo"
                                width={180}
                                height={60}
                                className={`object-contain transition-all duration-300 ${isScrolled || pathname !== '/'
                                        ? 'brightness-100'
                                        : 'brightness-0 invert'
                                    }`}
                                priority
                            />
                        </Link>
                    </div>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex md:items-center md:space-x-8">
                        {navLinks.map((link) => {
                            const isActive = pathname === link.path;
                            // Adjust link color based on scroll and page
                            const linkColor =
                                isScrolled || pathname !== '/'
                                    ? isActive ? 'text-brand-green' : 'text-slate-600 hover:text-brand-green'
                                    : isActive ? 'text-white' : 'text-slate-200 hover:text-white';

                            return (
                                <Link
                                    key={link.name}
                                    href={link.path}
                                    className={`text-[15px] font-medium transition-all duration-300 relative group ${linkColor}`}
                                >
                                    {link.name}
                                    <span
                                        className={`absolute bottom-[-4px] left-0 w-full h-[2px] rounded-full transform origin-left transition-transform duration-300 ${isActive ? 'scale-x-100 bg-brand-green' : 'scale-x-0 bg-brand-yellow group-hover:scale-x-100'}`}
                                    />
                                </Link>
                            );
                        })}

                        <Link
                            href="/contact"
                            className={`ml-4 px-6 py-2.5 rounded-full font-bold text-sm transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 ${isScrolled || pathname !== '/'
                                ? 'bg-brand-green text-white hover:bg-green-800'
                                : 'bg-white text-brand-green hover:bg-brand-yellow'
                                }`}
                        >
                            Support Us
                        </Link>
                    </div>

                    {/* Mobile menu button */}
                    <div className="flex items-center md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className={`inline-flex items-center justify-center p-2 rounded-md focus:outline-none transition-colors ${isScrolled || pathname !== '/' ? 'text-slate-600 hover:bg-slate-100' : 'text-white hover:bg-white/20'
                                }`}
                            aria-expanded={isOpen}
                        >
                            <span className="sr-only">Open main menu</span>
                            <svg
                                className={`${isOpen ? 'hidden' : 'block'} h-7 w-7`}
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                            </svg>
                            <svg
                                className={`${isOpen ? 'block' : 'hidden'} h-7 w-7`}
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Navigation Panel */}
            <div
                className={`md:hidden absolute w-full transition-all duration-300 ease-in-out origin-top ${isOpen ? 'scale-y-100 opacity-100' : 'scale-y-0 opacity-0 pointer-events-none'
                    }`}
            >
                <div className="bg-white px-4 pt-4 pb-6 shadow-2xl border-t border-slate-100 space-y-2 rounded-b-2xl">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.path}
                            onClick={() => setIsOpen(false)}
                            className={`block px-4 py-3 rounded-xl text-base font-semibold transition-colors ${pathname === link.path
                                ? 'text-brand-green bg-green-50'
                                : 'text-slate-600 hover:text-brand-green hover:bg-slate-50'
                                }`}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <div className="pt-4">
                        <Link
                            href="/contact"
                            onClick={() => setIsOpen(false)}
                            className="block w-full text-center px-4 py-3 rounded-xl bg-brand-green text-white font-bold text-base shadow-md"
                        >
                            Support Us
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    );
}
