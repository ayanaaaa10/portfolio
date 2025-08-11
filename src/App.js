import React, { useState, useEffect } from "react";
import { useInView } from "react-intersection-observer";

// Hamburger Menu component for mobile view
const HamburgerMenu = ({ onClick, isOpen }) => (
  <button onClick={onClick} className="md:hidden p-2 text-gray-900 dark:text-white focus:outline-none">
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path>
    </svg>
  </button>
);

// Animated Section component for scroll-based animations
const AnimatedSection = ({ children }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });
  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-in-out transform ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
      }`}
    >
      {children}
    </div>
  );
};

// Skill Card component with icon and hover effect
const SkillCard = ({ title, skills, icon }) => (
  <div className="bg-white dark:bg-gray-700 p-6 rounded-xl shadow-lg transform hover:scale-105 transition-transform duration-300 flex flex-col items-center text-center">
    <div className="mb-4">
      {icon}
    </div>
    <h3 className="text-xl font-bold mb-2 text-pink-600">{title}</h3>
    <ul className="list-disc list-inside space-y-1 text-left">
      {skills.map((skill, index) => (
        <li key={index}>{skill}</li>
      ))}
    </ul>
  </div>
);

// App component
const App = () => {
  const [theme, setTheme] = useState("light");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showScroll, setShowScroll] = useState(false);

  useEffect(() => {
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
      setTheme("dark");
    } else {
      document.documentElement.classList.remove('dark');
      setTheme("light");
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    localStorage.theme = newTheme;
    document.documentElement.classList.toggle('dark');
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const checkScrollTop = () => {
      if (!showScroll && window.pageYOffset > 400) {
        setShowScroll(true);
      } else if (showScroll && window.pageYOffset <= 400) {
        setShowScroll(false);
      }
    };
    window.addEventListener('scroll', checkScrollTop);
    return () => window.removeEventListener('scroll', checkScrollTop);
  }, [showScroll]);

  return (
    <div className="font-sans text-gray-900 bg-white dark:bg-gray-900 dark:text-white transition-colors duration-500">
      <header className="fixed top-0 left-0 w-full z-50 bg-white dark:bg-gray-900 shadow-md transition-colors duration-500">
        <nav className="container mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <a href="#hero" className="text-xl font-bold text-pink-600 flex items-center">
              <svg className="w-6 h-6 text-pink-500 inline-block mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l-4 16M6 9l14-9m-16 0l16 9m-13.5 3.5l13.5-3.5m-13.5 3.5L6 20"></path></svg>
              Arieana
            </a>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full text-gray-500 hover:text-pink-600 dark:text-gray-400 dark:hover:text-pink-400 transition-colors duration-300"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M10 2a1 1 0 011 1v1a1 1 0 01-2 0V3a1 1 0 011-1zm4 1a1 1 0 01.707.293l.707.707a1 1 0 01-1.414 1.414l-.707-.707A1 1 0 0114 3zM2 10a1 1 0 011-1h1a1 1 0 010 2H3a1 1 0 01-1-1zm15.707-7.707a1 1 0 010 1.414l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 0zM11 10a1 1 0 11-2 0 1 1 0 012 0zM9 16a1 1 0 011-1h1a1 1 0 010 2H9a1 1 0 01-1-1zm-4 1a1 1 0 01-.707-.293l-.707-.707a1 1 0 011.414-1.414l.707.707A1 1 0 015 17zM10 15a5 5 0 100-10 5 5 0 000 10zm-3-4a1 1 0 011-1h2a1 1 0 010 2H8a1 1 0 01-1-1z" clipRule="evenodd"></path></svg>
              ) : (
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" /></svg>
              )}
            </button>
          </div>
          <div className="hidden md:flex gap-6">
            <a href="#about" onClick={toggleMenu} className="text-gray-600 dark:text-gray-300 hover:text-pink-600 dark:hover:text-pink-400 transition-colors duration-300">About</a>
            <a href="#skills" onClick={toggleMenu} className="text-gray-600 dark:text-gray-300 hover:text-pink-600 dark:hover:text-pink-400 transition-colors duration-300">Skills</a>
            <a href="#projects" onClick={toggleMenu} className="text-gray-600 dark:text-gray-300 hover:text-pink-600 dark:hover:text-pink-400 transition-colors duration-300">Projects</a>
            <a href="#contact" onClick={toggleMenu} className="text-gray-600 dark:text-gray-300 hover:text-pink-600 dark:hover:text-pink-400 transition-colors duration-300">Contact</a>
          </div>
          <HamburgerMenu onClick={toggleMenu} isOpen={isMenuOpen} />
        </nav>
        {isMenuOpen && (
          <div className="md:hidden bg-white dark:bg-gray-900 shadow-md">
            <a href="#about" onClick={toggleMenu} className="block px-4 py-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800">About</a>
            <a href="#skills" onClick={toggleMenu} className="block px-4 py-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800">Skills</a>
            <a href="#projects" onClick={toggleMenu} className="block px-4 py-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800">Projects</a>
            <a href="#contact" onClick={toggleMenu} className="block px-4 py-2 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800">Contact</a>
          </div>
        )}
      </header>
      
      <main className="pt-16">
        {/* Hero Section with Image */}
        <section className="min-h-[80vh] flex flex-col md:flex-row items-center justify-center bg-gradient-to-b from-pink-200 to-white dark:from-gray-800 dark:to-gray-900 transition-colors duration-500 text-center md:text-left px-4 py-20" id="hero">
          <div className="p-4 md:order-2">
            <img 
              src="/arie.jpg" 
              alt="Arieana Insyirah" 
              className="w-48 h-48 md:w-64 md:h-64 rounded-full mx-auto md:mx-0 object-cover shadow-lg transform transition-transform duration-300 hover:scale-105" 
            />
          </div>
          <div className="p-4 mt-8 md:mt-0 md:w-1/2 md:order-1">
            <h1 className="text-5xl md:text-6xl font-bold mb-4 animate-fadeInDown">Hi, I'm Arieana Insyirah</h1>
            <p className="text-xl md:text-2xl mb-6 animate-fadeInUp">Software Engineering (Multimedia System Development)</p>
            <div className="flex justify-center md:justify-start gap-4 animate-fadeIn">
              <a
                href="#contact"
                className="px-6 py-3 bg-pink-600 text-white rounded-lg font-semibold hover:bg-pink-700 transform hover:scale-105 transition-all duration-300"
              >
                Contact Me
              </a>
              <a
                href="/Resume-Arieana Insyirah.pdf"
                className="px-6 py-3 border-2 border-pink-600 text-pink-600 rounded-lg font-semibold hover:bg-pink-600 hover:text-white transform hover:scale-105 transition-all duration-300"
                download
              >
                Download Resume
              </a>
            </div>
          </div>
        </section>

        {/* About Section */}
        <AnimatedSection>
          <section className="py-32 px-4 max-w-4xl mx-auto" id="about">
            <h2 className="text-3xl font-semibold mb-4 text-center">About Me</h2>
            <p className="text-lg leading-relaxed text-center">
              Dedicated Software Engineering and Multimedia graduate with hands-on experience in Java, C#, and multimedia design and development. Previously served as a Data Analyst Intern, where I generated actionable insights using SQL and Excel, and supported business decisions through data reporting. Adept in cross-functional collaboration, creative problem-solving, and project coordination. Known for combining technical proficiency with a strong eye for design to drive innovation and efficiency. Passionate about contributing to impactful tech solutions in fast-paced environments.
            </p>
          </section>
        </AnimatedSection>
        
        {/* Skills Section - Remade with more skills and interactive icons */}
        <AnimatedSection>
          <section className="py-20 px-4 bg-gray-100 dark:bg-gray-800 transition-colors duration-500" id="skills">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-3xl font-semibold mb-10 text-center">Skills</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                <SkillCard 
                  title="Frontend & Design"
                  skills={["HTML5", "CSS3", "JavaScript (ES6+)", "React", "Tailwind CSS", "UI/UX Design", "Figma", "3ds Max"]}
                  icon={<img src="https://skillicons.dev/icons?i=html,css,js,react,tailwind,figma" alt="Frontend & Design Icons" />}
                />
                <SkillCard 
                  title="Backend & Databases"
                  skills={["Node.js", "Express", "RESTful APIs", "Firebase", "C#", "SQL", "MySQL", "MongoDB"]}
                  icon={<img src="https://skillicons.dev/icons?i=nodejs,express,firebase,cs,mysql,mongodb" alt="Backend & Database Icons" />}
                />
                <SkillCard 
                  title="Tools & Platforms"
                  skills={["Git", "GitHub", "Jira", "Postman", "VS Code", "AWS (S3, EC2)", "Netlify"]}
                  icon={<img src="https://skillicons.dev/icons?i=git,github,jira,postman,vscode,aws,netlify" alt="Tools & Platforms Icons" />}
                />
              </div>
            </div>
          </section>
        </AnimatedSection>

        {/* Projects Section - Updated with a cleaner look */}
        <AnimatedSection>
          <section className="py-20 px-4" id="projects">
            <div className="max-w-5xl mx-auto">
              <h2 className="text-3xl font-semibold mb-10 text-center">Projects</h2>
              <div className="grid md:grid-cols-2 gap-8">
                {/* NEW PROJECT: Sejuk Sejuk Service WebApp */}
                <div className="bg-white dark:bg-gray-700 rounded-xl shadow-md p-6">
                  <h3 className="text-xl font-bold mb-2">Sejuk Sejuk Service WebApp</h3>
                  <p className="text-base">
                    A React and Firebase web application developed for a fictional air-conditioner service company. The app features a two-portal system to streamline operations: an Admin Portal for creating and assigning orders, and a Technician Portal for managing and completing jobs. A key feature is the automated notification system that sends a WhatsApp message to customers upon job completion and an email to the manager.
                  </p>
                  <div className="flex gap-4 mt-4">
                    <a 
                      href="https://sejuk-web-app.netlify.app/" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-block px-4 py-2 border-2 border-pink-600 text-pink-600 font-semibold rounded-lg hover:bg-pink-600 hover:text-white transition-colors duration-300"
                    >
                      Live Demo
                    </a>
                    <a 
                      href="https://github.com/ayanaaaa10/Sejuk-Sejuk-Service" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-block px-4 py-2 bg-pink-600 text-white font-semibold rounded-lg hover:bg-pink-700 transition-colors duration-300"
                    >
                      View on GitHub
                    </a>
                  </div>
                </div>
                {/* Project 1 */}
                <div className="bg-white dark:bg-gray-700 rounded-xl shadow-md p-6">
                  <h3 className="text-xl font-bold mb-2">BRN Clean-Up: Industrial Project</h3>
                  <p className="text-base">
                    An industrial project focused on data quality improvement. I was responsible for ensuring a one-to-one mapping between the company's BRN (Business Registration Number) and their official names. By utilizing tools like MS Excel and SQL, I identified and corrected mismatched or duplicate entries, which significantly improved the accuracy and consistency of the company's data records.
                  </p>
                  <div className="flex gap-4 mt-4"></div>
                  <a 
                      href="https://www.canva.com/design/DAGau3VOGyE/d9nnN6w3lnj7feycLUUl1g/edit?utm_content=DAGau3VOGyE&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-block px-4 py-2 border-2 border-pink-600 text-pink-600 font-semibold rounded-lg hover:bg-pink-600 hover:text-white transition-colors duration-300"
                    >
                      View Document
                    </a>
                </div>
                {/* Project 2 */}
                <div className="bg-white dark:bg-gray-700 rounded-xl shadow-md p-6">
                  <h3 className="text-xl font-bold mb-2">Pintar Solar: Final Year Project</h3>
                  <p className="text-base">
                    This was my final year project, where I developed an interactive space learning application designed for children aged 4-12. The app included fun features like educational videos, games, and augmented reality (AR) to make learning about space engaging. I handled the design and construction of the application using Unity software, and was also responsible for all project documentation and comprehensive testing.
                  </p>
                  <div className="flex gap-4 mt-4">
                    <a 
                      href="https://drive.google.com/file/d/1Q4rmyXYmpFJgD8ABCVGFS-F8-jzcsQ2x/view?usp=sharing" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-block px-4 py-2 border-2 border-pink-600 text-pink-600 font-semibold rounded-lg hover:bg-pink-600 hover:text-white transition-colors duration-300"
                    >
                      View Demo
                    </a>
                    <a 
                      href="https://github.com/ayanaaaa10/fyp" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-block px-4 py-2 bg-pink-600 text-white font-semibold rounded-lg hover:bg-pink-700 transition-colors duration-300"
                    >
                      View on GitHub
                    </a>
                  </div>
                </div>
                {/* Project 3 */}
                <div className="bg-white dark:bg-gray-700 rounded-xl shadow-md p-6">
                  <h3 className="text-xl font-bold mb-2">Zombie Battle: Game Development Project</h3>
                  <p className="text-base">
                    As part of a game development project, I created a First-Person Shooter (FPS) game set in a post-apocalyptic world overrun by zombies. The core gameplay involved players locating a vaccine to save humanity while surviving relentless zombie attacks. I focused on designing immersive environments and action-packed gameplay to deliver a thrilling and engaging user experience.
                  </p>
                  <div className="flex gap-4 mt-4">
                    <a 
                      href="https://github.com/ayanaaaa10/zombie-game" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-block px-4 py-2 border-2 border-pink-600 text-pink-600 font-semibold rounded-lg hover:bg-pink-600 hover:text-white transition-colors duration-300"
                    >
                      View on GitHub
                    </a>
                  </div>
                </div>
                 {/* Project 4 */}
                <div className="bg-white dark:bg-gray-700 rounded-xl shadow-md p-6">
                  <h3 className="text-xl font-bold mb-2">CareIn: Group Software Project</h3>
                  <p className="text-base">
                    In this group software project, we developed an application that provides chauffeuring services for a specific purpose. The app was created to assist people without reliable transportation in getting to important medical appointments, picking up medicine, and other essential tasks. I was involved in both the design and construction of the application using Android Studio, and played a key role in the project's documentation and testing phases.
                  </p>
                  <div className="flex gap-4 mt-4">
                    <a 
                      href="https://github.com/ayanaaaa10/CareIn" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="inline-block px-4 py-2 bg-pink-600 text-white font-semibold rounded-lg hover:bg-pink-700 transition-colors duration-300"
                    >
                      View on GitHub
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </AnimatedSection>
        
        {/* Contact Section */}
        <AnimatedSection>
          <section className="py-20 px-4 max-w-3xl mx-auto" id="contact">
            <h2 className="text-3xl font-semibold mb-6 text-center">Contact</h2>
            <form className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="Your Name"
                className="p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 bg-gray-50 dark:bg-gray-800 dark:border-gray-600 transition-colors duration-300"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 bg-gray-50 dark:bg-gray-800 dark:border-gray-600 transition-colors duration-300"
              />
              <textarea
                rows="5"
                placeholder="Your Message"
                className="p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-pink-500 bg-gray-50 dark:bg-gray-800 dark:border-gray-600 transition-colors duration-300"
              ></textarea>
              <button
                type="submit"
                className="bg-pink-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-pink-700 transform hover:scale-105 transition-all duration-300"
              >
                Send Message
              </button>
            </form>
          </section>
        </AnimatedSection>

        {/* Footer */}
        <footer className="text-center py-6 border-t dark:border-gray-700 transition-colors duration-500">
          <div className="flex justify-center gap-4 mb-2">
            <a href="https://github.com/ayanaaaa10" className="hover:underline hover:text-pink-600 dark:hover:text-pink-400" target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href="https://www.linkedin.com/in/arieana-insyirah/" className="hover:underline hover:text-pink-600 dark:hover:text-pink-400" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href="mailto:arieanainsyirah109@gmail.com" className="hover:underline hover:text-pink-600 dark:hover:text-pink-400">Email</a>
          </div>
          <p>&copy; 2025 Arieana Insyirah. All rights reserved.</p>
        </footer>

        {/* Scroll to Top Button */}
        {showScroll && (
          <button
            onClick={scrollTop}
            className="fixed bottom-6 right-6 p-3 bg-pink-600 text-white rounded-full shadow-lg hover:bg-pink-700 transform hover:scale-110 transition-all duration-300"
            aria-label="Scroll to top"
          >
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M10 3a1 1 0 011 1v10a1 1 0 11-2 0V4a1 1 0 011-1zm4.707 5.707a1 1 0 01-1.414 0L10 5.414 6.707 8.707a1 1 0 11-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z" clipRule="evenodd"></path></svg>
          </button>
        )}
      </main>
    </div>
  );
};

export default App;