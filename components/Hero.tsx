'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function Hero() {
    const images = ['/herosection1.png', '/herosetction2.jpeg'];
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentImageIndex((prevIndex) => (prevIndex + 1) % images.length);
        }, 6000); // Change image every 6 seconds

        return () => clearInterval(interval);
    }, [images.length]);

    return (
        <section className="relative w-full min-h-screen flex items-center justify-center overflow-hidden">
            {/* Background Images with Cross-fade */}
            <div className="absolute inset-0 z-0 bg-brand-green">
                {images.map((src, index) => (
                    <div
                        key={src}
                        className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentImageIndex ? 'opacity-100' : 'opacity-0'
                            }`}
                    >
                        <Image
                            src={src}
                            alt={`Hero Background ${index + 1}`}
                            fill
                            priority={index === 0}
                            className={`object-cover ${index === 1 ? 'object-top' : 'object-center'} scale-105 animate-[pulse_20s_infinite_alternate]`}
                            sizes="100vw"
                        />
                    </div>
                ))}

                {/* Soft, modern gradient overlay - untouched as requested */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/60 to-slate-900/30 z-10" />
            </div>

            {/* Hero Content */}
            <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white flex flex-col items-center pt-10 md:pt-16 pb-20">
                <div className="inline-block mb-6 px-5 py-2 rounded-full border border-white/30 bg-white/10 backdrop-blur-md text-white text-sm font-semibold tracking-wide animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                    ✨ Bringing Hope to Ethiopia's Streets
                </div>

                <h1 className="font-poppins font-extrabold text-5xl md:text-7xl lg:text-8xl mb-6 tracking-tight drop-shadow-xl animate-fade-in-up leading-tight" style={{ animationDelay: '200ms' }}>
                    Welcome to <br className="md:hidden" />
                    <span className="text-brand-yellow drop-shadow-lg">Tesefa Mender</span>
                </h1>

                <h2 className="text-xl md:text-3xl lg:text-3xl text-green-50 mb-8 max-w-4xl font-light opacity-95 drop-shadow-md animate-fade-in-up" style={{ animationDelay: '300ms' }}>
                    Empowering Lives Through Compassion and Action
                </h2>

                <div className="w-24 h-1 bg-brand-yellow/50 rounded-full mb-8 animate-fade-in-up" style={{ animationDelay: '400ms' }} />

                <div className="flex flex-col sm:flex-row gap-5 justify-center w-full sm:w-auto animate-fade-in-up" style={{ animationDelay: '600ms' }}>
                    <Link
                        href="/about"
                        className="group relative px-8 py-4 rounded-full font-bold text-lg bg-brand-yellow text-slate-900 shadow-[0_0_20px_rgba(202,138,4,0.4)] hover:shadow-[0_0_30px_rgba(202,138,4,0.6)] transition-all duration-300 hover:-translate-y-1 w-full sm:w-auto text-center overflow-hidden"
                    >
                        <span className="relative z-10 flex items-center justify-center">
                            Learn Our Story
                            <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"></path></svg>
                        </span>
                        <div className="absolute inset-0 bg-yellow-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-0" />
                    </Link>

                    <Link
                        href="/contact"
                        className="group px-8 py-4 rounded-full font-bold text-lg bg-white/10 backdrop-blur-md border border-white/30 text-white shadow-lg hover:bg-white hover:text-slate-900 transition-all duration-300 hover:-translate-y-1 w-full sm:w-auto text-center"
                    >
                        Contact Us
                    </Link>
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 animate-bounce hidden md:block">
                <svg className="w-6 h-6 text-white/50" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                    <path d="M19 14l-7 7m0 0l-7-7m7 7V3"></path>
                </svg>
            </div>
        </section>
    );
}
