import Image from 'next/image';
import Link from 'next/link';
import ProjectCard from '@/components/ProjectCard';

export default function ProjectsPage() {
    const projects = [
        {
            title: "Holiday Food Security",
            amharic: "ለዋና ዋና በአላት አቅም ለሌላቸው ምግብ አቅርቦት",
            description: "Ensuring no family goes hungry during significant holidays. We provide essential food supplies and nutritional support to those most in need, fostering a spirit of community and celebration for all.",
            imageSrc: "/Holiday Food Security.png"
        },
        {
            title: "Student Supplies & Success",
            amharic: "የተማሪዎች አመታዊ የትምህርት መሳሪያ ማቅረብ",
            description: "Equipping the next generation with the tools they need to thrive. Every year, we provide comprehensive school kits and learning materials to students who otherwise could not afford to attend school.",
            imageSrc: "/Student Supplies & Success.jpeg"
        },
        {
            title: "Support for the Vulnerable",
            amharic: "ለአቅመ ደካሞች የተለያዩ ድጋፎች",
            description: "Providing a dignified life for the elderly and most vulnerable members of our society. Our programs offer tailored humanitarian assistance and social support to ensure no one is left behind.",
            imageSrc: "/Support for the Vulnerable.jpeg"
        },
        {
            title: "Rapid Disaster Relief",
            amharic: "የተፈጥሮ አደጋ ሲደርስ እርዳታ",
            description: "Standing on the front lines when disaster strikes. We deliver life-saving aid and long-term rehabilitation support to communities affected by natural and man-made emergencies across Ethiopia.",
            imageSrc: "/Rapid Disaster Relief.jpeg"
        },
        {
            title: "Healthcare Access & Sponsorships",
            amharic: "አቅም ለሌላቸው የህክምና እርዳታ",
            description: "Bridging the gap in healthcare. We facilitate essential medical treatments and financial sponsorships for individuals and families facing life-threatening health challenges without the means to pay.",
            imageSrc: "/Healthcare Access & Sponsorships.jpeg"
        },
        {
            title: "Integrated Social Welfare",
            amharic: "በአጠቃላይ በትምህርት፣ ጤና እና ማህበራዊ ድጋፎች",
            description: "A comprehensive approach to community upliftment. We focus on long-term sustainability through combined initiatives in education, healthcare, and social advocacy to create resilient villages of hope.",
            imageSrc: "/Integrated Social Welfare.jpeg"
        }
    ];

    return (
        <div className="flex flex-col min-h-screen bg-slate-50">
            {/* Hero Section */}
            <section className="relative w-full h-[60vh] min-h-[450px] flex items-center justify-center overflow-hidden">
                {/* Background Image */}
                <div className="absolute inset-0 z-0 bg-brand-green">
                    <Image
                        src="/projectsbg.png"
                        alt="Tesefa Mender Project Background"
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
                        To bridge the gap for Ethiopia’s most underserved populations by providing life-saving humanitarian aid, comprehensive educational support, and specialized medical sponsorships.
                    </p>
                </div>
            </section>

            {/* Intro Section */}
            <section className="relative -mt-16 z-30 pb-20 md:pb-28 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
                <div className="glass-card bg-white rounded-3xl p-8 md:p-14 text-center shadow-2xl animate-fade-in-up" style={{ animationDelay: '300ms' }}>
                    <h2 className="font-poppins font-bold text-3xl md:text-4xl text-slate-900 mb-6 tracking-tight">
                        Sustainable Impact Through <span className="text-brand-green">Holistic Programs</span>
                    </h2>
                    <div className="w-16 h-1 bg-brand-yellow mx-auto mb-8 rounded-full" />
                    <p className="text-lg text-slate-600 leading-relaxed font-roboto mb-6">
                        Our initiatives are designed as a comprehensive ecosystem of support, moving beyond temporary aid to create lasting stability. From the critical moment a family receives emergency disaster relief to the day a student walks into a classroom equipped with the tools to succeed, every program is intentional, transparent, and deeply rooted in the community.
                    </p>
                    <p className="text-lg text-slate-600 leading-relaxed font-roboto">
                        We address urgent humanitarian needs while simultaneously building the foundations for long-term health, education, and economic independence. Explore the core pillars that allow Hope Village Foundation to transform compassion into measurable action across Ethiopia.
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
                                amharic={project.amharic}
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
