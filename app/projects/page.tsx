import Image from 'next/image';
import Link from 'next/link';
import ProjectCard from '@/components/ProjectCard';

export default function ProjectsPage() {
    const projects = [
        {
            title: "Safe Shelter & Trauma-Informed Care",
            description: "Immediate protection, counseling, and medical support for youth transitioning off the streets. We provide a secure, loving environment where deep healing can begin.",
            imageSrc: "/img1.png"
        },
        {
            title: "Life Skills & Education",
            description: "Formal schooling transition paired with essential life skills training. From emotional regulation and hygiene to critical decision-making and leadership development.",
            imageSrc: "/img2.png"
        },
        {
            title: "Vocational Training Workshops",
            description: "Equipping older youth for self-sufficiency through hands-on skills training in tailoring, woodworking, basic IT, and entrepreneurship essentials.",
            imageSrc: "/img3.png"
        },
        {
            title: "Family Reunification & Aftercare",
            description: "Dedicated social workers tracing families, conducting mediation, and providing ongoing support post-reunification to ensure long-term stability and success.",
            imageSrc: "/img1.png"
        },
        {
            title: "Community Outreach & Prevention",
            description: "Street-based interventions and parent education programs designed to identify at-risk families early and prevent children from turning to the streets.",
            imageSrc: "/img2.png"
        }
    ];

    return (
        <div className="flex flex-col min-h-screen bg-slate-50">
            {/* Hero Section */}
            <section className="relative w-full h-[60vh] min-h-[450px] flex items-center justify-center overflow-hidden">
                {/* Background Image */}
                <div className="absolute inset-0 z-0 bg-brand-green">
                    <Image
                        src="/img3.png"
                        alt="Ethiopian youth engaging in an activity"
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
                    <div className="inline-block mb-4 px-5 py-2 rounded-full bg-brand-yellow/90 backdrop-blur-md text-slate-900 border border-yellow-300 text-sm font-bold tracking-wider uppercase shadow-sm animate-fade-in-up">
                        Our Work
                    </div>
                    <h1 className="font-poppins font-extrabold text-5xl md:text-7xl mb-6 tracking-tight drop-shadow-xl animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                        Projects & Programs
                    </h1>
                    <p className="text-xl md:text-2xl text-green-50 max-w-3xl font-light opacity-95 drop-shadow-md animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                        To bridge the gap for Ethiopia’s underserved populations through humanitarian aid, vocational training, and specialized support.
                    </p>
                </div>
            </section>

            {/* Intro Section */}
            <section className="relative -mt-16 z-30 pb-20 md:pb-28 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
                <div className="glass-card bg-white rounded-3xl p-8 md:p-14 text-center shadow-2xl animate-fade-in-up" style={{ animationDelay: '300ms' }}>
                    <h2 className="font-poppins font-bold text-3xl md:text-4xl text-slate-900 mb-6 tracking-tight">
                        Transforming Lives Through <span className="text-brand-green">Targeted Programs</span>
                    </h2>
                    <div className="w-16 h-1 bg-brand-yellow mx-auto mb-8 rounded-full" />
                    <p className="text-lg text-slate-600 leading-relaxed font-roboto mb-6">
                        Our projects are designed as a comprehensive continuum of care. From the critical moment a child is welcomed off the streets into our safe shelter, to the proud day they graduate with vocational skills or are joyfully reunited with their family, every step is intentional and deeply supported.
                    </p>
                    <p className="text-lg text-slate-600 leading-relaxed font-roboto">
                        We address immediate safety and trauma needs while simultaneously building long-term independence, resilience, and hope. Explore the core initiatives that make our mission possible.
                    </p>
                </div>
            </section>

            {/* Projects Grid Section */}
            <section className="bg-slate-50 py-16 md:py-24 relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 xl:gap-10">
                        {projects.map((project, index) => (
                            <ProjectCard
                                key={index}
                                title={project.title}
                                description={project.description}
                                imageSrc={project.imageSrc}
                                delay={`${index * 100}ms`}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Final CTA Banner */}
            <section className="bg-gradient-mission py-24 md:py-32 text-white text-center relative overflow-hidden">
                {/* Decorative background circle */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white opacity-5 rounded-full blur-3xl pointer-events-none" />

                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center relative z-10">
                    <h2 className="font-poppins font-bold text-4xl md:text-5xl mb-6 tracking-tight drop-shadow-sm">
                        Help Expand These Life-Changing Programs
                    </h2>
                    <p className="text-lg md:text-xl text-green-50 mb-12 max-w-2xl font-light opacity-90 drop-shadow-sm line-clamp-3">
                        None of this work is possible without the support of dedicated partners and donors.
                        Join us in bridging the gap for Ethiopia’s underserved populations through sustainable action and compassion.
                    </p>
                    <Link
                        href="/contact"
                        className="inline-block bg-brand-yellow text-slate-900 font-bold text-lg px-12 py-5 rounded-full shadow-xl hover:shadow-2xl hover:bg-yellow-400 transition-all duration-300 transform hover:-translate-y-1"
                    >
                        Support Us Today
                    </Link>
                </div>
            </section>
        </div>
    );
}
