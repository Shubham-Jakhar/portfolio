"use client"

export default function InfiniteScrollCarousel() {
    const items = [
        {
            name: "React",
            logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg"
        },
        {
            name: "MongoDB",
            logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg"
        },
        {
            name: "Express",
            logo: "express-logo.png",
            whiteLogo: true,
        },
        {
            name: "Node.js",
            logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg"
        },
        {
            name: "Git",
            logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/git/git-original.svg"
        },
        {
            name: "Vercel",
            logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vercel/vercel-original.svg",
            darkLogo: true,
        },
        {
            name: "HTML",
            logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg",
            lightLogo: true,
        },
        {
            name: "CSS",
            logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
            lightLogo: true,
        },
        {
            name: "JavaScript",
            logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
            lightLogo: true,
        },
        {
            name: "Tailwind CSS",
            logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg"
        },
        {
            name: "Bootstrap",
            logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg",
            darkLogo: true,
        },
        {
            name: "C++",
            logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg",
            lightLogo: true,
        },
        {
            name: "Python",
            logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg"
        },
        {
            name: "Oracle",
            logo: "oracle-logo.png",
            darkLogo: true,
        },
        {
            name: "MySQL",
            logo: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg",
            darkLogo: true,
        },
    ]

    const duplicatedItems = Array(4).fill(items).flat()

    return (
        <div className="w-full overflow-hidden px-6 sm:px-12 md:px-24 lg:px-48">
            <style>{`
        @keyframes infiniteScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-25%); }
        }
        .carousel-track {
          animation: infiniteScroll 50s linear infinite;
          will-change: transform;
        }
      `}</style>

            <div className="relative overflow-hidden py-4">
                <div className="absolute top-0 left-0 h-full w-16 sm:w-20 md:w-24 z-20 pointer-events-none bg-gradient-to-r from-black to-transparent" />
                <div className="absolute top-0 right-0 h-full w-16 sm:w-20 md:w-24 z-20 pointer-events-none bg-gradient-to-l from-black to-transparent" />
                <div className="carousel-track flex w-max gap-8">
                    {duplicatedItems.map((item, index) => (
                        <div key={index} className="flex-shrink-0 flex items-center gap-3 px-4">
                            <div className="w-7 h-7 sm:w-8 sm:h-8 opacity-80">
                                <img
                                    src={item.logo}
                                    alt={item.name}
                                    className="w-full h-full object-contain"
                                    style={{
                                        filter: item.whiteLogo
                                            ? "saturate(0%) brightness(2.2) invert(0.05)"
                                            : item.lightLogo
                                                ? "saturate(0%) brightness(1.05) contrast(1.5)"
                                                : item.darkLogo
                                                    ? "saturate(0%) brightness(1.8) contrast(1.2) invert(0.15)"
                                                    : "saturate(0%) brightness(0.85) contrast(1.1)",
                                    }}
                                />
                            </div>
                            <span className="text-sm sm:text-base font-bold text-gray-400 whitespace-nowrap">
                                {item.name}
                            </span>
                        </div>
                    ))}
                </div>

            </div>
        </div>
    )
}
