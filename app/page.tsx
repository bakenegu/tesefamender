import Hero from '@/components/Hero';
import StatCard from '@/components/StatCard';
import Link from 'next/link';

export default function Home() {
    return (
        <div className="flex flex-col min-h-screen">
            {/* Hero Section */}
            <Hero />

            {/* Mission & Impact Section */}
            <section className="bg-slate-50 py-24 md:py-32 relative overflow-hidden">
                {/* Subtle decorative background blob */}
                <div className="absolute top-0 right-0 -mt-20 -mr-20 w-96 h-96 bg-brand-green opacity-5 rounded-full blur-3xl pointer-events-none" />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="text-center max-w-3xl mx-auto mb-20 animate-fade-in-up">
                        <h2 className="font-poppins font-bold text-4xl md:text-5xl text-slate-900 mb-6 tracking-tight">
                            Our Mission
                        </h2>
                        <div className="w-24 h-1 bg-brand-yellow mx-auto mb-8 rounded-full" />
                        <p className="text-lg md:text-xl text-slate-600 leading-relaxed font-roboto">
                            To bridge the gap for Ethiopia’s most underserved populations by providing life-saving humanitarian aid, comprehensive educational support, and specialized medical sponsorships. Built on a five-year legacy of grassroots impact, we empower women, youth, and the elderly through vocational training and sustainable crisis response, ensuring every individual lives with the dignity and opportunity they deserve.
                        </p>
                    </div>

                    <div className="text-center max-w-3xl mx-auto mb-20 animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                        <h2 className="font-poppins font-bold text-4xl md:text-5xl text-slate-900 mb-6 tracking-tight">
                            Our Vision
                        </h2>
                        <div className="w-24 h-1 bg-brand-yellow mx-auto mb-8 rounded-full" />
                        <p className="text-lg md:text-xl text-slate-600 leading-relaxed font-roboto">
                            To become a leading catalyst for sustainable change in Ethiopia, where a culture of volunteerism and organized compassion transforms vulnerable communities into resilient villages of hope.
                        </p>
                    </div>

                    {/* Core Pillars Section Header */}
                    <div className="text-center max-w-3xl mx-auto mb-16 animate-fade-in-up" style={{ animationDelay: '150ms' }}>
                        <h2 className="font-poppins font-bold text-3xl md:text-4xl text-slate-800 mb-4 tracking-tight">
                            The Three Core Pillars
                        </h2>
                        <p className="text-lg text-slate-500 leading-relaxed font-roboto italic opacity-80">
                            Breaking down our mission into three key action points focused on our stakeholders' goals:
                        </p>
                    </div>

                    {/* Core Pillars Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
                        {/* Empowerment Pillar */}
                        <div className="glass-card bg-white p-8 rounded-3xl group hover-lift relative overflow-hidden transition-all duration-500 animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                            <div className="absolute top-0 right-0 w-24 h-24 bg-green-50 rounded-bl-full -mr-6 -mt-6 transition-transform group-hover:scale-110 ease-out duration-700 z-0" />
                            <div className="relative z-10">
                                <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center mb-6 shadow-sm text-2xl group-hover:scale-110 transition-transform duration-300">
                                    🌱
                                </div>
                                <h3 className="font-poppins font-bold text-2xl text-slate-900 mb-4 group-hover:text-brand-green transition-colors">
                                    Empowerment
                                </h3>
                                <p className="text-slate-600 leading-relaxed">
                                    Providing vocational training and seed capital to youth and women to foster economic independence and self-sufficiency.
                                </p>
                            </div>
                        </div>

                        {/* Protection Pillar */}
                        <div className="glass-card bg-white p-8 rounded-3xl group hover-lift relative overflow-hidden transition-all duration-500 animate-fade-in-up" style={{ animationDelay: '300ms' }}>
                            <div className="absolute top-0 right-0 w-24 h-24 bg-yellow-50 rounded-bl-full -mr-6 -mt-6 transition-transform group-hover:scale-110 ease-out duration-700 z-0" />
                            <div className="relative z-10">
                                <div className="w-14 h-14 bg-yellow-100 rounded-2xl flex items-center justify-center mb-6 shadow-sm text-2xl group-hover:scale-110 transition-transform duration-300">
                                    🛡️
                                </div>
                                <h3 className="font-poppins font-bold text-2xl text-slate-900 mb-4 group-hover:text-brand-yellow transition-colors">
                                    Protection
                                </h3>
                                <p className="text-slate-600 leading-relaxed">
                                    Rescuing and raising abandoned children while providing humanitarian relief to the elderly and displaced populations.
                                </p>
                            </div>
                        </div>

                        {/* Resilience Pillar */}
                        <div className="glass-card bg-white p-8 rounded-3xl group hover-lift relative overflow-hidden transition-all duration-500 animate-fade-in-up" style={{ animationDelay: '400ms' }}>
                            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-50 rounded-bl-full -mr-6 -mt-6 transition-transform group-hover:scale-110 ease-out duration-700 z-0" />
                            <div className="relative z-10">
                                <div className="w-14 h-14 bg-blue-100 rounded-2xl flex items-center justify-center mb-6 shadow-sm text-2xl group-hover:scale-110 transition-transform duration-300">
                                    🌊
                                </div>
                                <h3 className="font-poppins font-bold text-2xl text-slate-900 mb-4 group-hover:text-blue-600 transition-colors">
                                    Resilience
                                </h3>
                                <p className="text-slate-600 leading-relaxed">
                                    Delivering rapid response to natural and man-made disasters while promoting environmental protection and health initiatives.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Stat Cards Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
                        <StatCard value="150+" label="Children Supported" delay="0ms" />
                        <StatCard value="10+" label="Vocational Skills for Youth" delay="100ms" />
                        <StatCard value="100%" label="Trauma-Informed Care" delay="200ms" />
                        <StatCard value="25+" label="Family Reunifications" delay="300ms" />
                    </div>
                </div>
            </section>

            {/* Call to Action Banner Section */}
            <section className="bg-gradient-mission py-24 md:py-32 text-white text-center relative overflow-hidden">
                {/* Decorative background overlay */}
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542884748-26514e21a206?q=80&w=3000&auto=format&fit=crop')] opacity-10 bg-cover bg-center mix-blend-overlay" />

                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center relative z-10">
                    <h2 className="font-poppins font-bold text-4xl md:text-6xl mb-6 tracking-tight drop-shadow-sm">
                        Join Us in Building Hope
                    </h2>
                    <p className="text-lg md:text-2xl text-green-50 mb-12 max-w-2xl font-light opacity-90 drop-shadow-sm">
                        Your support helps us reach more children and provide the care and education they need to thrive.
                        Get involved today and be part of transforming lives.
                    </p>
                    <Link
                        href="/contact"
                        className="inline-block bg-brand-yellow text-slate-900 font-bold text-lg px-12 py-5 rounded-full shadow-xl hover:shadow-2xl hover:bg-yellow-400 transition-all duration-300 transform hover:-translate-y-1"
                    >
                        Get in Touch
                    </Link>
                </div>
            </section>
        </div>
    );
}
