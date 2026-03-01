interface ValueCardProps {
    icon: string;
    title: string;
    description: string;
    className?: string; // Allow optional styling from parent
}

export default function ValueCard({ icon, title, description, className = '' }: ValueCardProps) {
    return (
        <div className={`glass-card bg-white p-8 rounded-3xl relative overflow-hidden group hover-lift ${className}`}>
            {/* Decorative gradient blob */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-gradient-to-br from-green-50 to-yellow-50 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-2xl z-0 pointer-events-none" />

            <div className="relative z-10">
                <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center mb-8 shadow-inner group-hover:bg-white group-hover:shadow-md transition-all duration-300">
                    <span className="text-3xl transform group-hover:scale-110 transition-transform duration-300" aria-hidden="true">
                        {icon}
                    </span>
                </div>

                <h3 className="font-poppins font-bold text-2xl text-slate-900 mb-4 group-hover:text-brand-green transition-colors">
                    {title}
                </h3>

                <p className="font-roboto text-slate-600 leading-relaxed text-[15px]">
                    {description}
                </p>
            </div>

            {/* Modern bottom accent line */}
            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-brand-yellow to-brand-green transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
        </div>
    );
}
