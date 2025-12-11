import {
  Github,
  Linkedin,
  Mail,
  User,
  Briefcase,
  Rocket,
} from 'lucide-react';
import NavBar from './components/NavBar';
import ProjectCard from './components/ProjectCard';
import ContactForm from './components/ContactForm';
import StarField from './components/StarField';
import MeteorShower from './components/MeteorShower';
import TechHub from './components/TechHub';
import InfiniteScrollCarousel from './components/InfiniteScrollCarousel';

function App() {

  return (
    <div className="min-h-screen bg-deepSpace text-white relative overflow-hidden">
      <StarField />
      <MeteorShower />
      <NavBar />

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative px-4">
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <div className="space-y-6">
            <h2 className="text-white align-center md:text-xl mb-10 mt-20 select-none ">Welcome to the <span className="text-transparent bg-clip-text bg-gradient-to-br from-purple-600 to-blue-600">web portfolio </span>of</h2>
            <div className="w-44 h-44 rounded-full p-1 bg-gradient-to-br from-purple-600 to-blue-600 mx-auto">
              <img
                src="profile.jpg"
                alt="image of Kritika Adhikari"
                className="w-full h-full rounded-full object-cover bg-white p-0.5"
              />
            </div>
            <h1 className="text-white text-6xl xs:text-8xl font-extrabold leading-none sm:whitespace-nowrap tracking-tight md:text-7xl lg:text-5xl select-none">Shubham<span className="text-transparent bg-clip-text bg-gradient-to-br from-purple-600 to-blue-600"> Jakhar</span></h1>
            <div className="relative inline-block">
              <h2 className="text-4xl md:text-3xl font-bold mb-4 animate-float">
                Full Stack Developer
              </h2>
              <div className="absolute -bottom-2 left-0 w-full h-0.5 bg-gradient-to-r from-purple-600 via-blue-600 to-violet-500 animate-pulse"></div>
            </div>
            <p className="text-xl md:text-1xl text-starWhite/90 mb-8 animate-fade-in opacity-0 [animation-delay:1000ms] max-w-2xl mx-auto leading-relaxed">
              Delivering powerful website driven by a passion for
              solving real-world challenges.
            </p>
            <p className="text-xs md:text-xs  text-center text-gray-400 tracking-widest  font-semibold uppercase mt-16">Scroll down to learn more about my skills &amp; experiences</p>
            <div className="flex gap-6 justify-center animate-fade-in opacity-0 [animation-delay:1200ms]">
              <a
                href="https://github.com/Shubham-Jakhar"
                className="group relative p-3 bg-deepSpace/50 rounded-full hover:bg-deepSpace/80 transition-all duration-300 border border-starWhite/10"
              >
                <Github className="w-6 h-6 group-hover:text-nebulaPink transition-colors" />
                <div className="absolute inset-0 rounded-full bg-nebulaPink/20 group-hover:scale-150 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
              </a>
              <a
                href="https://www.linkedin.com/in/shubham-jakhar-dev/"
                className="group relative p-3 bg-deepSpace/50 rounded-full hover:bg-deepSpace/80 transition-all duration-300 border border-starWhite/10"
              >
                <Linkedin className="w-6 h-6 group-hover:text-cosmicBlue transition-colors" />
                <div className="absolute inset-0 rounded-full bg-cosmicBlue/20 group-hover:scale-150 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
              </a>
              <a
                href="mailto:shubhamjakhar16@gmail.com"
                className="group relative p-3 bg-deepSpace/50 rounded-full hover:bg-deepSpace/80 transition-all duration-300 border border-starWhite/10"
              >
                <Mail className="w-6 h-6 group-hover:text-emerald-500 transition-colors" />
                <div className="absolute inset-0 rounded-full bg-emerald-500/20 group-hover:scale-150 opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
              </a>
            </div>
            <div className="mt-12 animate-bounce-slow">
              <Rocket className="w-8 h-8 mx-auto text-purple-600" />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="w-full md:w-1/2 group">
              <div className="relative rounded-2xl overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-nebulaPink/20 to-cosmicBlue/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <img
                  src="https://images.unsplash.com/photo-1629904853716-f0bc54eea481?auto=format&fit=crop&q=80"
                  alt="Profile"
                  className="rounded-2xl shadow-2xl transform group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
            <div className="w-full md:w-1/2 space-y-6">
              <h2 className="text-4xl font-bold bg-gradient-to-r from-purple-600 to-blue-400 text-transparent bg-clip-text">
                About Me
              </h2>
              <p className="text-starWhite/80 leading-relaxed">
                I’m a full-stack developer focused on building clean, responsive, and scalable web applications. I enjoy solving real problems through efficient APIs, intuitive UI, and modern development practices. I’m continuously learning new tools and aim to deliver fast, reliable, and user-centered digital experiences.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="group bg-deepSpace/50 border border-nebulaPink/20 p-6 rounded-lg backdrop-blur-sm transform hover:scale-105 transition-all duration-300">
                  <User className="w-6 h-6 mb-2 text-nebulaPink group-hover:animate-pulse" />
                  <h3 className="font-semibold mb-1 text-starWhite group-hover:text-nebulaPink transition-colors">
                    Experience
                  </h3>
                  <p className="text-starWhite/70">1+ Years</p>
                </div>
                <div className="group bg-deepSpace/50 border border-cosmicBlue/20 p-6 rounded-lg backdrop-blur-sm transform hover:scale-105 transition-all duration-300">
                  <Briefcase className="w-6 h-6 mb-2 text-cosmicBlue group-hover:animate-pulse" />
                  <h3 className="font-semibold mb-1 text-starWhite group-hover:text-cosmicBlue transition-colors">
                    Projects
                  </h3>
                  <p className="text-starWhite/70">5+ Completed</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Skills Section */}
      <section id="skills" className="py-20 px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-purple-600 to-blue-400 text-transparent bg-clip-text">
            Skills & Technologies
          </h2>
          <TechHub />
          <InfiniteScrollCarousel />

        </div>
      </section >

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 relative z-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-nebulaPink to-cosmicBlue text-transparent bg-clip-text">
            Featured Projects
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ProjectCard
              title="E-Commerce Application"
              description="Full-featured e-commerce store with multi role user authentication functionality"
              image="https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&q=80"
              tags={['React', 'Express', 'MongoDB']}
              liveLink="https://forever-india.vercel.app/"
              codeLink="https://github.com/Shubham-Jakhar/E-commerce"
            />
            <ProjectCard
              title="Room & Apartments Booking Application"
              description="Property rental app with seamless bookings and multi-role access control."
              image="https://www.travelbookingagent.in/images/travel-business.jpg"
              tags={['Express', 'Ejs', 'MongoDB']}
              liveLink="https://cozynest-india.vercel.app/"
              codeLink="https://github.com/Shubham-Jakhar/cozyNest"
            />
            <ProjectCard
              title="Expense Tracker Application"
              description="Real time personal finance management tool with responsive reporting features"
              image="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80"
              tags={['NodeJs', 'Chart.js', 'MySQL']}
              codeLink="#"
            />
          </div>
        </div>
      </section>

      {/* Contact Section */}
      < section id="contact" className="py-20 px-4 relative z-10" >
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold mb-12 text-center bg-gradient-to-r from-nebulaPink to-cosmicBlue text-transparent bg-clip-text">
            Get In Touch
          </h2>
          <div className="bg-deepSpace/30 backdrop-blur-lg rounded-2xl border border-starWhite/10 p-8">
            <ContactForm />
          </div>
        </div>
      </section >

      {/* Footer */}
      < footer className="py-16 px-4 border-t border-starWhite/10 relative z-10" >
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-400 text-transparent bg-clip-text mb-4">
                Shubham jakhar
              </h3>
              <p className="text-starWhite/70 mb-4">
                Full Stack Developer specializing in React, ExpressJs, and database
                optimization
              </p>
              <div className="flex gap-4">
                <a
                  href="https://github.com/Shubham-Jakhar"
                  className="text-starWhite/70 hover:text-purple-600 transition-colors"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/shubham-jakhar-dev/"
                  className="text-starWhite/70 hover:text-purple-600 transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="mailto:shubhamjakhar16@gmail.com"
                  className="text-starWhite/70 hover:text-purple-600 transition-colors"
                >
                  <Mail className="w-5 h-5" />
                </a>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2">
                <li>
                  <a
                    href="#about"
                    className="text-starWhite/70 hover:text-purple-600 transition-colors"
                  >
                    About
                  </a>
                </li>
                <li>
                  <a
                    href="#projects"
                    className="text-starWhite/70 hover:text-purple-600 transition-colors"
                  >
                    Projects
                  </a>
                </li>
                <li>
                  <a
                    href="#skills"
                    className="text-starWhite/70 hover:text-purple-600 transition-colors"
                  >
                    Skills
                  </a>
                </li>
                <li>
                  <a
                    href="#contact"
                    className="text-starWhite/70 hover:text-purple-600 transition-colors"
                  >
                    Contact
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Get in Touch</h3>
              <p className="text-starWhite/70 mb-2">
                Email: shubhamjakhar16@gmail.com
              </p>
            </div>
          </div>
          <div className="border-t border-starWhite/10 pt-8 text-center">
            <p className="text-starWhite/50">
              &copy; {new Date().getFullYear()} Shubham. All rights reserved.
            </p>
          </div>
        </div>
      </footer >
    </div >
  );
}

export default App;
