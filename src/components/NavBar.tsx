const NavBar = () => {
  return (
    
      <div className=" mx-auto px-4 bg-black fixed w-full z-50 ">
        <div className="flex justify-between items-center py-4 bg-black">
          <a href="#" className="group relative">
            <div className="text-2xl font-bold relative">
              <span className="animate-signature-draw inline-block">
                <span className="bg-gradient-to-br from-purple-600 to-blue-600 text-transparent bg-clip-text">
                  Shubham
                </span>
              </span>
              <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-br from-purple-600 to-blue-600 group-hover:w-full transition-all duration-500"></div>
            </div>
          </a>
          <div className="hidden md:flex space-x-8">
            <a
              href="#about"
              className="text-gray-300 hover:text-purple-600 transition-colors"
            >
              About
            </a>
            <a
              href="#projects"
              className="text-gray-300 hover:text-purple-600 transition-colors"
            >
              Projects
            </a>
            <a
              href="#skills"
              className="text-gray-300 hover:text-purple-600 transition-colors"
            >
              Skills
            </a>
            <a
              href="#contact"
              className="text-gray-300 hover:text-purple-600 transition-colors"
            >
              Contact
            </a>
          </div>
          <a
            href="#contact"
            className="bg-gradient-to-br from-purple-600 to-blue-600 text-white px-6 py-2 rounded-full hover:opacity-90 transition-opacity"
          >
            Hire Me
          </a>
        </div>
      </div>
    
  );
};

export default NavBar;
