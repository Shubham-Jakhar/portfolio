import { useEffect, useState } from "react";

const ICON_SIZE = 50;
const iconPositions = {
    top: [
        { x: 40,  y: 60,  src: "mongo-icon.png" },
        { x: 120, y: 60,  src: "express-icon.png" },
        { x: 200, y: 60,  src: "react-icon.png" },
        { x: 280, y: 60,  src: "node-icon.jpg" },
        { x: 360, y: 60,  src: "git-icon.png" }
    ],
    middleLeft:   { x: 40,  y: 200, src: "bootstrap-icon.jpg" },
    middleCenter: { x: 200, y: 200, src: "center-icon.png" },
    middleRight:  { x: 360, y: 200, src: "tailwind-icon.png" },
    bottom: [
        { x: 40,  y: 340, src: "cpp-icon.png" },
        { x: 200, y: 340, src: "html-icon.png" },
        { x: 360, y: 340, src: "mysql-icon.png" }
    ]
};

const makePath = (from, to) => {
    if (from.x === to.x || from.y === to.y)
        return `M ${from.x} ${from.y} L ${to.x} ${to.y}`;
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const CURVE = 0.35;
    const cx = from.x + dx * 0.2;
    const cy = from.y + dy * 1.3 - dy * CURVE;
    return `M ${from.x} ${from.y} Q ${cx} ${cy} ${to.x} ${to.y}`;
};

const CENTER = iconPositions.middleCenter;
const CENTER_R = ICON_SIZE * 0.7;

const IconCircle = ({ pos, size = ICON_SIZE, clipId }) => {
    const half = size / 2;
    return (
        <>
            <defs>
                <clipPath id={clipId}>
                    <circle cx={pos.x} cy={pos.y} r={half - 3} />
                </clipPath>
            </defs>
            {/* white background circle */}
            <circle
                cx={pos.x}
                cy={pos.y}
                r={half}
                fill="white"
                stroke="#e5e7eb"
                strokeWidth="1.5"
                style={{ filter: "drop-shadow(0 2px 6px rgba(0,0,0,0.12))" }}
            />
            {/* icon image clipped to circle */}
            <image
                href={pos.src}
                x={pos.x - half + 6}
                y={pos.y - half + 6}
                width={size - 12}
                height={size - 12}
                clipPath={`url(#${clipId})`}
                preserveAspectRatio="xMidYMid meet"
            />
        </>
    );
};

const TechHub = () => {
    const allIcons = [
        ...iconPositions.top,
        iconPositions.middleLeft,
        iconPositions.middleRight,
        ...iconPositions.bottom
    ];

    const allPaths = allIcons.map((pos, idx) => {
        const dx = CENTER.x - pos.x;
        const dy = CENTER.y - pos.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const factor = distance > CENTER_R ? (distance - CENTER_R) / distance : 1;
        const end = { x: pos.x + dx * factor, y: pos.y + dy * factor };
        return { id: idx, d: makePath(pos, end) };
    });

    const [activePaths, setActivePaths] = useState([]);
    const [animKey, setAnimKey] = useState(0);

    useEffect(() => {
        const cycle = () => {
            const count = Math.floor(Math.random() * 3) + 1;
            const selected = [];
            while (selected.length < count) {
                const r = Math.floor(Math.random() * allPaths.length);
                if (!selected.includes(r)) selected.push(r);
            }
            setActivePaths(selected);
            setAnimKey(Date.now());
            setTimeout(() => {
                setActivePaths([]);
                setAnimKey(Date.now());
                setTimeout(cycle, 80);
            }, 1200);
        };
        cycle();
    }, []);

    return (
        <div className="relative w-full flex justify-center py-1">
            <style>{`
                @keyframes dash {
                    from { stroke-dashoffset: 0; }
                    to   { stroke-dashoffset: -900; }
                }
            `}</style>

            {/* SVG fills full width, height auto-adjusts via viewBox aspect ratio */}
            <svg
                viewBox="0 0 400 450"
                preserveAspectRatio="xMidYMid meet"
                className="w-full max-w-[400px]"
                style={{ display: "block" }}
            >
                <defs>
                    <linearGradient id="grad" x1="0" y1="0" x2="400" y2="0" gradientUnits="userSpaceOnUse">
                        <stop offset="0%"   stopColor="#FFAA40" stopOpacity="0" />
                        <stop offset="25%"  stopColor="#FFAA40" />
                        <stop offset="75%"  stopColor="#9C40FF" />
                        <stop offset="100%" stopColor="#9C40FF" stopOpacity="0" />
                    </linearGradient>
                </defs>

                {/* Base (dim) paths */}
                {allPaths.map((p) => (
                    <path
                        key={`base-${p.id}`}
                        d={p.d}
                        stroke="gray"
                        strokeWidth="3"
                        strokeOpacity="0.22"
                        fill="none"
                        strokeLinecap="round"
                    />
                ))}

                {/* Animated paths */}
                {allPaths.map((p, idx) =>
                    activePaths.includes(idx) ? (
                        <path
                            key={`anim-${p.id}-${animKey}`}
                            d={p.d}
                            stroke="url(#grad)"
                            strokeWidth="3"
                            fill="none"
                            strokeLinecap="round"
                            strokeDasharray="40 900"
                            style={{ animation: "dash 1.8s linear forwards" }}
                        />
                    ) : null
                )}

                {/* Top icons */}
                {iconPositions.top.map((p, i) => (
                    <IconCircle key={`top-${i}`} pos={p} size={ICON_SIZE} clipId={`clip-top-${i}`} />
                ))}

                {/* Middle left */}
                <IconCircle pos={iconPositions.middleLeft} size={ICON_SIZE} clipId="clip-ml" />

                {/* Middle right */}
                <IconCircle pos={iconPositions.middleRight} size={ICON_SIZE} clipId="clip-mr" />

                {/* Bottom icons */}
                {iconPositions.bottom.map((p, i) => (
                    <IconCircle key={`bot-${i}`} pos={p} size={ICON_SIZE} clipId={`clip-bot-${i}`} />
                ))}

                {/* Center icon — slightly larger */}
                <IconCircle pos={CENTER} size={ICON_SIZE * 1.4} clipId="clip-center" />
            </svg>
        </div>
    );
};

export default TechHub;