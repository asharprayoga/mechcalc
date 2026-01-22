import Link from "next/link";

interface ToolCardProps {
    id: string;
    title: string;
    description: string;
    icon: React.ReactNode;
    href: string;
    status: "active" | "comingSoon";
    badges?: string[];
    color?: string;
    external?: boolean;
}

export default function ToolCard({
    title,
    description,
    icon,
    href,
    status,
    badges = [],
    color = "primary",
    external = false,
}: ToolCardProps) {
    const isDisabled = status === "comingSoon";

    const colorClasses: Record<string, string> = {
        primary: "from-primary-500/20 to-primary-700/5 border-primary-500/20 hover:border-primary-500",
        blue: "from-blue-500/20 to-blue-700/5 border-blue-500/20 hover:border-blue-500",
        cyan: "from-cyan-500/20 to-cyan-700/5 border-cyan-500/20 hover:border-cyan-500",
        purple: "from-purple-500/20 to-purple-700/5 border-purple-500/20 hover:border-purple-500",
        orange: "from-orange-500/20 to-orange-700/5 border-orange-500/20 hover:border-orange-500",
        pink: "from-pink-500/20 to-pink-700/5 border-pink-500/20 hover:border-pink-500",
        slate: "from-slate-500/20 to-slate-700/5 border-slate-500/20 hover:border-slate-500",
        red: "from-red-500/20 to-red-700/5 border-red-500/20 hover:border-red-500",
        sky: "from-sky-500/20 to-sky-700/5 border-sky-500/20 hover:border-sky-500",
    };

    const glowClasses: Record<string, string> = {
        primary: "from-primary-500/0",
        blue: "from-blue-500/0",
        cyan: "from-cyan-500/0",
        purple: "from-purple-500/0",
        orange: "from-orange-500/0",
        pink: "from-pink-500/0",
        slate: "from-slate-500/0",
        red: "from-red-500/0",
        sky: "from-sky-500/0",
    };

    const iconClasses: Record<string, string> = {
        primary: "text-primary-400",
        blue: "text-blue-400",
        cyan: "text-cyan-400",
        purple: "text-purple-400",
        orange: "text-orange-400",
        pink: "text-pink-400",
        slate: "text-slate-400",
        red: "text-red-400",
        sky: "text-sky-400",
    };

    const activeColor = colorClasses[color] || colorClasses.primary;
    const activeGlow = glowClasses[color] || glowClasses.primary;
    const activeIcon = iconClasses[color] || iconClasses.primary;

    const cardClassName = `tool-card group relative flex flex-col p-5 sm:p-6 rounded-2xl bg-gradient-to-br ${activeColor} border backdrop-blur-sm ${isDisabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`;

    const cardContent = (
        <>
            {/* Glow effect on hover */}
            <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${activeGlow} to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

            {/* Icon */}
            <div className="icon-wrapper mb-4 relative z-10">{icon}</div>

            {/* Title */}
            <h3 className="text-xl font-semibold text-white mb-2 relative z-10">
                {title}
            </h3>

            {/* Description */}
            <p className="text-sm text-white/60 mb-4 flex-grow relative z-10">
                {description}
            </p>

            {/* Badges */}
            {badges.length > 0 && (
                <div className="flex flex-wrap gap-2 relative z-10">
                    {badges.map((badge) => (
                        <span key={badge} className="badge">
                            {badge}
                        </span>
                    ))}
                </div>
            )}

            {/* Coming Soon badge */}
            {isDisabled && (
                <div className="absolute top-4 right-4 z-10">
                    <span className="badge badge-coming-soon">Coming Soon</span>
                </div>
            )}

            {/* Arrow icon */}
            {!isDisabled && (
                <div className="absolute bottom-6 right-6 w-10 h-10 rounded-full bg-white/5 flex items-center justify-center opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-300">
                    <svg
                        className={`w-5 h-5 ${activeIcon}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                    </svg>
                </div>
            )}
        </>
    );

    if (isDisabled) {
        return (
            <div className={cardClassName} aria-disabled={true}>
                {cardContent}
            </div>
        );
    }

    if (external) {
        return (
            <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={cardClassName}
            >
                {cardContent}
            </a>
        );
    }

    return (
        <Link href={href} className={cardClassName}>
            {cardContent}
        </Link>
    );
}
