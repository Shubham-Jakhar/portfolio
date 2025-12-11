import { useEffect, useState } from "react";

const ICON_SIZE = 50;
const iconPositions = {
    top: [
        { x: 40, y: 60, src: "mongo-icon.png" },
        { x: 120, y: 60, src: "express-icon.png" },
        { x: 200, y: 60, src: "react-icon.png" }, 
        { x: 280, y: 60, src: "node-icon.jpg" },
        { x: 360, y: 60, src: "git-icon.png" }
    ],
    middleLeft: { x: 40, y: 200, src: "bootstrap-icon.jpg" },
    middleCenter: { x: 200, y: 200, src: "center-icon.png" },
    middleRight: { x: 360, y: 200, src: "tailwind-icon.png" },
    bottom: [
        { x: 40, y: 340, src: "cpp-icon.png" },
        { x: 200, y: 340, src: "html-icon.png" }, 
        { x: 360, y: 340, src: "mysql-icon.png" }
    ]
};

const makePath = (from, to) => {
    if (from.x === to.x || from.y === to.y) return `M ${from.x} ${from.y} L ${to.x} ${to.y}`;
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const CURVE = 0.35;
    const cx = from.x + dx * 0.2;
    const cy = from.y + dy * 1.3 - dy * CURVE;
    return `M ${from.x} ${from.y} Q ${cx} ${cy} ${to.x} ${to.y}`;
};

const TechHub = () => {
    const allIcons = [
        ...iconPositions.top,
        iconPositions.middleLeft,
        iconPositions.middleRight,
        ...iconPositions.bottom
    ];

    const centerRadius = ICON_SIZE * 0.7;
    const allPaths = allIcons.map((pos, idx) => {
        const dx = iconPositions.middleCenter.x - pos.x;
        const dy = iconPositions.middleCenter.y - pos.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const factor = distance > centerRadius ? (distance - centerRadius) / distance : 1;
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
            <div className="relative w-[400px] h-[450px]">
                <svg className="absolute inset-0 w-full h-full z-0" viewBox="0 0 400 450">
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
                    <defs>
                        <linearGradient id="grad" x1="0" y1="0" x2="400" y2="0" gradientUnits="userSpaceOnUse">
                            <stop offset="0%" stopColor="#FFAA40" stopOpacity="0" />
                            <stop offset="25%" stopColor="#FFAA40" />
                            <stop offset="75%" stopColor="#9C40FF" />
                            <stop offset="100%" stopColor="#9C40FF" stopOpacity="0" />
                        </linearGradient>
                    </defs>
                </svg>
                {iconPositions.top.map((p, i) => (
                    <div
                        key={`top-${i}`}
                        className="absolute rounded-full overflow-hidden border-2 border-gray-200 shadow-lg z-10 bg-white"
                        style={{
                            width: ICON_SIZE,
                            height: ICON_SIZE,
                            left: p.x - ICON_SIZE / 2,
                            top: p.y - ICON_SIZE / 2
                        }}
                    >
                        <img src={p.src} alt="" className="w-full h-full object-contain p-2" />
                    </div>
                ))}

                <div
                    className="absolute rounded-full overflow-hidden border-2 border-gray-200 shadow-lg z-10 bg-white"
                    style={{
                        width: ICON_SIZE,
                        height: ICON_SIZE,
                        left: iconPositions.middleLeft.x - ICON_SIZE / 2,
                        top: iconPositions.middleLeft.y - ICON_SIZE / 2
                    }}
                >
                    <img src={iconPositions.middleLeft.src} alt="" className="w-full h-full object-contain p-2" />
                </div>

                <div
                    className="absolute rounded-full overflow-hidden shadow-xl z-10 bg-white"
                    style={{
                        width: ICON_SIZE * 1.4,
                        height: ICON_SIZE * 1.4,
                        left: iconPositions.middleCenter.x - ICON_SIZE * 0.7,
                        top: iconPositions.middleCenter.y - ICON_SIZE * 0.7
                    }}
                >
                    <img src={iconPositions.middleCenter.src} alt="" className="w-full h-full object-contain p-3" />
                </div>

                <div
                    className="absolute rounded-full overflow-hidden border-2 border-gray-200 shadow-lg z-10 bg-white"
                    style={{
                        width: ICON_SIZE,
                        height: ICON_SIZE,
                        left: iconPositions.middleRight.x - ICON_SIZE / 2,
                        top: iconPositions.middleRight.y - ICON_SIZE / 2
                    }}
                >
                    <img src={iconPositions.middleRight.src} alt="" className="w-full h-full object-cotain p-3" />
                </div>

                {iconPositions.bottom.map((p, i) => (
                    <div
                        key={`bottom-${i}`}
                        className="absolute rounded-full overflow-hidden border-2 border-gray-200 shadow-lg z-10 bg-white"
                        style={{
                            width: ICON_SIZE,
                            height: ICON_SIZE,
                            left: p.x - ICON_SIZE / 2,
                            top: p.y - ICON_SIZE / 2
                        }}
                    >
                        <img src={p.src} alt="" className="w-full h-full object-contain p-2" />
                    </div>
                ))}

                <style>{`
          @keyframes dash {
            from { stroke-dashoffset: 0; }
            to { stroke-dashoffset: -900; }
          }
        `}</style>
            </div>
        </div>
    );
};

export default TechHub;
