import Image from 'next/image';
import ValueCard from '@/components/ValueCard';

export default function AboutPage() {
    return (
        <div className="flex flex-col min-h-screen bg-slate-50">
            {/* Hero / Banner Section */}
            <section className="relative w-full h-[60vh] min-h-[450px] flex items-center justify-center overflow-hidden">
                {/* Background Image */}
                <div className="absolute inset-0 z-0 bg-brand-green">
                    <Image
                        src="/aboutpage1.png"
                        alt="Ethiopian youth in community"
                        fill
                        priority
                        className="object-cover object-center"
                        sizes="100vw"
                    />
                    {/* Stronger gradient overlay so white nav text is readable */}
                    <div className="absolute inset-0 bg-gradient-to-b from-slate-900/80 via-brand-green/70 to-slate-50 z-10 mix-blend-multiply" />
                </div>

                {/* Hero Content */}
                <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white flex flex-col items-center pt-16">
                    <div className="inline-block mb-4 px-5 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sm font-semibold tracking-wider uppercase drop-shadow-sm animate-fade-in-up">
                        Who We Are
                    </div>
                    <h1 className="font-poppins font-extrabold text-5xl md:text-7xl mb-6 tracking-tight drop-shadow-xl animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                        About Tesefa Mender
                    </h1>
                    <p className="text-xl md:text-2xl text-green-50 max-w-2xl font-light opacity-95 drop-shadow-md animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                        Our Story, Mission, Vision & Values
                    </p>
                </div>
            </section>

            {/* Our Story Section */}
            <section className="relative -mt-16 z-30 pb-20 md:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <div className="bg-white rounded-3xl p-8 md:p-16 flex flex-col lg:flex-row items-center gap-12 shadow-2xl animate-fade-in-up" style={{ animationDelay: '300ms' }}>
                    <div className="lg:w-1/2 space-y-8">
                        <div className="flex items-center gap-4 mb-2">
                            <div className="w-12 h-[2px] bg-brand-yellow" />
                            <h2 className="font-poppins font-bold text-sm tracking-widest text-brand-yellow uppercase">
                                The Beginning
                            </h2>
                        </div>

                        <h3 className="font-poppins font-bold text-4xl md:text-5xl text-slate-900 leading-tight">
                            Our Story: From Grassroots Compassion to National Impact
                        </h3>

                        <p className="text-lg text-slate-600 leading-relaxed font-roboto">
                            For over five years, the founders of Hope Village Foundation operated as a dedicated grassroots movement, driven by the belief that organized compassion can transform a nation. What began as a personal mission on social media to provide food security for the elderly and medical funds for the sick has grown into a structured lifeline for thousands of Ethiopia’s most vulnerable citizens.
                        </p>

                        <div className="pl-6 border-l-4 border-brand-green/30">
                            <p className="text-lg text-slate-600 leading-relaxed font-roboto italic">
                                "We realized that true transformation requires more than just temporary aid—it requires a legally recognized, coordinated, and sustainable 'Village of Hope' where every individual can find a path to dignity."
                            </p>
                        </div>

                        <p className="text-lg text-slate-600 leading-relaxed font-roboto">
                            Inspired by our roots—'Tesfa' (Hope) and 'Mender' (Village)—we have evolved from a community initiative into a formal NGO. Our legacy includes providing annual educational materials to over 1,000 students and standing on the front lines of Ethiopia’s greatest challenges, from the Borana droughts to the Gofa landslide response. Today, we continue to build that safe haven where real, lasting change begins.
                        </p>
                    </div>

                    <div className="lg:w-1/2 relative w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-xl group">
                        <Image
                            src="/ourstory.png"
                            alt="Tesefa Mender Story Illustration"
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                            sizes="(max-width: 1024px) 100vw, 50vw"
                        />
                        <div className="absolute inset-0 ring-1 ring-inset ring-black/10 rounded-2xl" />
                    </div>
                </div>
            </section>

            {/* Mission & Vision Section */}
            <section className="bg-slate-50 py-16 md:py-24 relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                        {/* Mission Card */}
                        <div className="bg-white p-10 md:p-14 rounded-3xl group hover-lift relative overflow-hidden shadow-[0_8px_30px_#0000000a] border border-white">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-green-50 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110 ease-out duration-700 z-0" />
                            <div className="relative z-10">
                                <div className="w-14 h-14 bg-green-100 rounded-2xl flex items-center justify-center mb-8 shadow-sm text-2xl" aria-hidden="true">
                                    🎯
                                </div>
                                <h2 className="font-poppins font-bold text-3xl text-slate-900 mb-6">
                                    Our Mission
                                </h2>
                                <p className="text-lg text-slate-600 leading-relaxed">
                                    To bridge the gap for Ethiopia’s most underserved populations by providing life-saving humanitarian aid, comprehensive educational support, and specialized medical sponsorships. Built on a five-year legacy of grassroots impact, we empower women, youth, and the elderly through vocational training and sustainable crisis response, ensuring every individual lives with the dignity and opportunity they deserve.
                                </p>
                            </div>
                        </div>

                        {/* Vision Card */}
                        <div className="bg-white p-10 md:p-14 rounded-3xl group hover-lift relative overflow-hidden shadow-[0_8px_30px_#0000000a] border border-white">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-50 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110 ease-out duration-700 z-0" />
                            <div className="relative z-10">
                                <div className="w-14 h-14 bg-yellow-100 rounded-2xl flex items-center justify-center mb-8 shadow-sm text-2xl" aria-hidden="true">
                                    🔭
                                </div>
                                <h2 className="font-poppins font-bold text-3xl text-slate-900 mb-6">
                                    Our Vision
                                </h2>
                                <p className="text-lg text-slate-600 leading-relaxed">
                                    To become a leading catalyst for sustainable change in Ethiopia, where a culture of volunteerism and organized compassion transforms vulnerable communities into resilient villages of hope.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Core Values Section */}
            <section className="bg-white py-24 md:py-32 relative">
                <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-slate-200 to-transparent" />

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-20 relative z-10">
                    <h2 className="font-poppins font-bold text-4xl md:text-5xl text-slate-900 mb-6 tracking-tight">
                        Our <span className="text-brand-green">Core Values</span>
                    </h2>
                    <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto">
                        These guiding principles shape every decision, interaction, and program at Tesefa Mender.
                    </p>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        <ValueCard
                            icon="💖"
                            title="Compassion"
                            description="We lead with empathy, recognizing the deep trauma experienced by street-connected youth and offering unconditional love."
                        />
                        <ValueCard
                            icon="🤝"
                            title="Dignity"
                            description="Every child has inherent self-worth. We treat each young person with the utmost respect and honor their individual journey."
                        />
                        <ValueCard
                            icon="🌱"
                            title="Empowerment"
                            description="We focus on capability rather than vulnerability, equipping youth with the education and skills needed for a self-sustaining future."
                        />
                        <ValueCard
                            icon="🏡"
                            title="Family First"
                            description="Whenever safe and possible, we believe the best place for a child is within a family, making reunification a primary goal."
                            className="lg:col-span-1 lg:col-start-1" // Center the last two in a 3 col grid conceptually (or leave as is)
                        />
                        <ValueCard
                            icon="🔄"
                            title="Sustainability"
                            description="We aim for lasting impact, building programs that support long-term community transformation rather than short-term fixes."
                        />
                    </div>
                </div>
            </section>

            {/* Meet Our Team Section */}
            <section className="bg-slate-50 py-24 md:py-32">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-20">
                    <h2 className="font-poppins font-bold text-4xl md:text-5xl text-slate-900 mb-6 tracking-tight">
                        Meet Our Team
                    </h2>
                    <p className="text-lg md:text-xl text-slate-500 max-w-2xl mx-auto">
                        A dedicated group of professionals, social workers, and educators committed to changing lives.
                    </p>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { role: 'Board Chairperson', image: '/Board Chairperson.jpeg', name: 'Girmachew Asfaw' },
                            { role: 'Executive Director', image: '/Executive Director.jpeg', name: 'Wubeshet Megra' },
                            { role: 'Vice Board Chairperson', image: '/Vice Board Chairperson.jpeg', name: 'Yodahe Teshome' },
                            { role: 'Board Secretary', image: '/Board Secretary.jpeg', name: 'Muluken Teshome' },
                            { role: 'Finance Manager', image: '/Finance Manager.jpeg', name: 'Endale Biru' },
                            { role: 'Board Member', image: '/Board Member.jpeg', name: 'Barsefa Bereda' },
                            { role: 'Board Member', image: '/Board Member1.jpeg', name: 'Nadew Dejene' }
                        ].map((member, i) => (
                            <div key={i} className="bg-white rounded-3xl p-8 text-center flex flex-col items-center hover-lift group shadow-[0_8px_30px_#0000000a] border border-white">
                                <div className="w-32 h-32 rounded-full bg-slate-100 mb-6 flex items-center justify-center shadow-inner group-hover:shadow-xl transition-all duration-500 overflow-hidden relative border-4 border-white">
                                    <Image
                                        src={member.image}
                                        alt={member.role}
                                        fill
                                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                </div>
                                <h4 className="font-poppins font-bold text-xl text-slate-900 mb-2 group-hover:text-brand-green transition-colors">
                                    {member.role === 'Vice Board Chairperson' ? 'Mrs. ' : 'Mr. '}{member.name}
                                </h4>
                                <p className="text-brand-yellow font-semibold text-sm tracking-wide uppercase">
                                    {member.role}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
