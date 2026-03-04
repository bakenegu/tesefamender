import Image from 'next/image';
import Link from 'next/link';

interface ProjectCardProps {
    title: string;
    amharic: string;
    description: string;
    imageSrc: string;
    delay?: string;
}

export default function ProjectCard({ title, amharic, description, imageSrc, delay = "0ms" }: ProjectCardProps) {
    return (
        <div
            className="bg-white rounded-3xl overflow-hidden group hover-lift flex flex-col h-full animate-fade-in-up shadow-[0_8px_30px_#0000000a] border border-white"
            style={{ animationDelay: delay }}
        >
            {/* Image Container */}
            <div className="relative w-full h-56 sm:h-64 overflow-hidden">
                <Image
                    src={imageSrc}
                    alt={title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
                {/* Dark overlay that fades partially on hover */}
                <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-slate-900/10 transition-colors duration-500 z-10" />
            </div>

            {/* Content Container */}
            <div className="p-8 flex flex-col flex-grow relative z-20 bg-white">
                <div className="text-brand-green font-medium text-sm mb-2 opacity-80 font-poppins">
                    {amharic}
                </div>
                <h3 className="font-poppins font-bold text-2xl text-slate-900 mb-4 group-hover:text-brand-green transition-colors leading-tight">
                    {title}
                </h3>

                <p className="font-roboto text-slate-600 leading-relaxed mb-8 flex-grow text-[15px]">
                    {description}
                </p>

                {/* Button Region pushed to the bottom */}
                <div className="mt-auto pt-4 border-t border-slate-100 flex items-center justify-between">
                    <Link
                        href="/contact"
                        className="inline-flex items-center text-brand-green font-bold text-sm tracking-wide uppercase hover:text-brand-yellow transition-colors duration-300 group/link"
                    >
                        Learn More
                        <svg
                            className="w-5 h-5 ml-2 transform group-hover/link:translate-x-1 transition-transform"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                        >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </Link>
                </div>
            </div>

            {/* Top accent line that expands on hover */}
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-brand-yellow to-brand-green transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left z-30" />
        </div>
    );
}
