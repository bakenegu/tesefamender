interface StatCardProps {
    value: string;
    label: string;
    delay?: string;
}

export default function StatCard({ value, label, delay = "0ms" }: StatCardProps) {
    return (
        <div
            className="glass-card bg-white p-8 rounded-2xl flex flex-col items-center justify-center text-center group hover-lift relative overflow-hidden animate-fade-in-up"
            style={{ animationDelay: delay }}
        >
            {/* Decorative top gradient border effect */}
            <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-brand-green to-brand-green-light transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out" />

            {/* Subtle background blob on hover */}
            <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-green-50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

            <h3 className="font-poppins font-extrabold text-5xl md:text-6xl text-brand-green mb-3 drop-shadow-sm select-none tracking-tighter">
                {value}
            </h3>
            <p className="font-roboto text-slate-500 font-medium text-lg leading-snug group-hover:text-slate-800 transition-colors duration-300 z-10">
                {label}
            </p>
        </div>
    );
}
