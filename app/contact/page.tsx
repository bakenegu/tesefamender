'use client';
import React from 'react';

export default function ContactPage() {
    return (
        <div className="flex flex-col min-h-screen bg-slate-50 pt-24 pb-16">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 w-full">

                <div className="text-center mb-16 animate-fade-in-up">
                    <h1 className="font-poppins font-extrabold text-4xl md:text-6xl text-brand-green mb-6 tracking-tight">
                        Get in Touch
                    </h1>
                    <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto font-roboto">
                        We'd love to hear from you. Whether you want to volunteer, partner with us, or support our mission, our team is ready to connect.
                    </p>
                </div>

                <div className="glass-card bg-white p-8 md:p-12 rounded-3xl shadow-xl animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">

                        {/* Contact Info Block */}
                        <div className="space-y-8">
                            <div>
                                <h3 className="font-poppins font-bold text-2xl text-slate-800 mb-2">Our Office</h3>
                                <p className="text-slate-600 leading-relaxed font-roboto">
                                    Addis Ababa, Ethiopia<br />
                                    (Operating across multiple regions)
                                </p>
                            </div>

                            <div>
                                <h3 className="font-poppins font-bold text-2xl text-slate-800 mb-2">Contact Details</h3>
                                <ul className="space-y-4 text-slate-600 font-roboto">
                                    <li className="flex items-center">
                                        <span className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-brand-green mr-4">✉️</span>
                                        <a href="mailto:info@tesefamender.org" className="hover:text-brand-green transition-colors font-medium">
                                            info@tesefamender.org
                                        </a>
                                    </li>
                                    <li className="flex items-center">
                                        <span className="w-10 h-10 rounded-full bg-yellow-50 flex items-center justify-center text-brand-yellow mr-4">📞</span>
                                        <span className="font-medium">+251 911 607 957</span>
                                    </li>
                                </ul>
                            </div>
                        </div>

                        {/* Simple Contact Form Placeholder */}
                        <div>
                            <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                                <div>
                                    <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                                    <input type="text" id="name" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green transition-shadow bg-slate-50" placeholder="John Doe" />
                                </div>
                                <div>
                                    <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                                    <input type="email" id="email" className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green transition-shadow bg-slate-50" placeholder="john@example.com" />
                                </div>
                                <div>
                                    <label htmlFor="message" className="block text-sm font-semibold text-slate-700 mb-2">Message</label>
                                    <textarea id="message" rows={4} className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green transition-shadow bg-slate-50 resize-none" placeholder="How can we help?" />
                                </div>
                                <button type="button" className="w-full bg-brand-green text-white font-bold py-4 rounded-xl hover:bg-green-800 transition-colors duration-300 shadow-md hover:shadow-lg">
                                    Send Message
                                </button>
                            </form>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
