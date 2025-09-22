import React, { useState, useEffect } from 'react';
import { ChevronDown, Github, Linkedin, Mail, ExternalLink, Code, User, Briefcase, MessageCircle } from 'lucide-react';

const Portfolio = () => {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    
  
      // Update active section based on scroll position
      const sections = ['home', 'about', 'projects', 'achievements', 'hobbies', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-black text-white font-mono overflow-x-hidden">
      {/* Navigation */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-black/90 backdrop-blur-md border-b border-pink-500/30' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
              {/* REPLACE: Add your name/logo here */}
             
            </div>
            
            <div className="hidden md:flex space-x-8">
              {['home', 'about', 'projects', 'achievements', 'hobbies', 'contact'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item)}
                  className={`capitalize relative px-4 py-2 transition-colors duration-300 ${
                    activeSection === item 
                      ? 'text-pink-500' 
                      : 'text-gray-300 hover:text-pink-400'
                  }`}
                >
                  {item}
                  {activeSection === item && (
                    <div className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-pink-500 to-purple-600 animate-pulse" />
                  )}
                </button>
              ))}
            </div>

            {/* Mobile menu button */}
            <button className="md:hidden text-pink-500">
              <Code size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-2 h-2 bg-pink-500 rounded-full animate-ping" />
          <div className="absolute top-40 right-32 w-1 h-1 bg-purple-500 rounded-full animate-pulse" />
          <div className="absolute bottom-32 left-1/4 w-3 h-3 bg-pink-400 rounded-full animate-bounce" />
          <div className="absolute bottom-20 right-20 w-2 h-2 bg-purple-400 rounded-full animate-ping" style={{ animationDelay: '1s' }} />
        </div>

        <div className="text-center z-10 max-w-4xl mx-auto px-6">
          {/* Profile Picture Container */}
          <div className="mb-8">
            <div className="w-48 h-48 mx-auto rounded-full border-4 border-pink-500 p-1 bg-gradient-to-r from-pink-500 to-purple-600 animate-pulse">
              <div className="w-full h-full rounded-full bg-gray-800 flex items-center justify-center overflow-hidden">
                {/* REPLACE: Add your profile picture here */}
                <User size={80} className="text-gray-400" />
                {/* Example: <img src="your-profile-picture.jpg" alt="Profile" className="w-full h-full object-cover" /> */}
              </div>
            </div>
          </div>

          <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-pink-500 via-purple-600 to-pink-500 bg-clip-text text-transparent animate-pulse">
            {/* REPLACE: Add your name here */}
            Juhi Shahani
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 mb-4 typewriter">
            {/* REPLACE: Add your title/role here */}
            Full Stack Developer | UI/UX Designer | Cybersecurity Enthusiast
          </p>
          
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto leading-relaxed">
            {/* REPLACE: Add your brief description here */}
            Crafting digital experiences in the cyber realm. Passionate about creating innovative solutions that push the boundaries of technology.
          </p>

          <div className="flex justify-center space-x-6 mb-12">
            {/* REPLACE: Add your social media links here */}
            <a href="#" className="p-3 border border-pink-500 rounded-full hover:bg-pink-500 transition-all duration-300 hover:scale-110">
              <Github size={24} />
            </a>
            <a href="#" className="p-3 border border-pink-500 rounded-full hover:bg-pink-500 transition-all duration-300 hover:scale-110">
              <Linkedin size={24} />
            </a>
            <a href="#" className="p-3 border border-pink-500 rounded-full hover:bg-pink-500 transition-all duration-300 hover:scale-110">
              <Mail size={24} />
            </a>
          </div>

          <button 
            onClick={() => scrollToSection('about')}
            className="animate-bounce"
          >
            <ChevronDown size={32} className="text-pink-500" />
          </button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="min-h-screen py-20 relative">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-5xl font-bold mb-16 text-center bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
            About Me
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <p className="text-gray-300 leading-relaxed text-lg">
                {/* REPLACE: Add your detailed description here */}
                Welcome to my digital domain. I'm a passionate developer who lives at the intersection of creativity and technology. With expertise spanning full-stack development, cybersecurity, and cutting-edge design, I create digital experiences that are both functional and visually stunning.
              </p>
              
              <p className="text-gray-300 leading-relaxed text-lg">
                {/* REPLACE: Add more about your journey/experience */}
                My journey in the tech world has been driven by an insatiable curiosity for emerging technologies and a desire to solve complex problems through elegant code. I believe in writing clean, efficient code that not only works but inspires.
              </p>

              <div className="pt-6">
                <h3 className="text-2xl font-bold text-pink-500 mb-4">Skills & Expertise</h3>
                <div className="grid grid-cols-2 gap-4">
                  {/* REPLACE: Modify skills based on your expertise */}
                  {['React', 'Node.js', 'Python', 'Cybersecurity', 'UI/UX Design', 'Machine Learning', 'Blockchain', 'Cloud Computing'].map((skill, index) => (
                    <div key={skill} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-pink-500 rounded-full animate-pulse" style={{ animationDelay: `${index * 0.2}s` }} />
                      <span className="text-gray-300">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="w-full h-96 bg-gradient-to-r from-pink-500/20 to-purple-600/20 rounded-lg border border-pink-500/30 p-6 backdrop-blur-sm">
                {/* REPLACE: Add another image or keep the code visualization */}
                <div className="h-full flex items-center justify-center">
                  <div className="text-center">
                    <Code size={80} className="text-pink-500 mx-auto mb-4 animate-pulse" />
                    <p className="text-gray-400">Passionate about clean code</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="min-h-screen py-20 bg-gray-900/50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-5xl font-bold mb-16 text-center bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
            Projects
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Project Card 1 */}
            <div className="bg-black/50 border border-pink-500/30 rounded-lg p-6 hover:border-pink-500 transition-all duration-300 hover:scale-105 group">
              <div className="h-48 bg-gradient-to-r from-pink-500/20 to-purple-600/20 rounded-lg mb-4 flex items-center justify-center">
                {/* REPLACE: Add project image here */}
                <Briefcase size={40} className="text-pink-500 group-hover:scale-110 transition-transform duration-300" />
                {/* Example: <img src="project1-image.jpg" alt="Project 1" className="w-full h-full object-cover rounded-lg" /> */}
              </div>
              
              <h3 className="text-xl font-bold text-pink-500 mb-2">
                {/* REPLACE: Add project title */}
                Cyber Dashboard
              </h3>
              
              <p className="text-gray-300 mb-4 text-sm">
                {/* REPLACE: Add project description */}
                A real-time cybersecurity monitoring dashboard with threat detection and analysis capabilities.
              </p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {/* REPLACE: Add technologies used */}
                {['React', 'Node.js', 'WebSocket'].map((tech) => (
                  <span key={tech} className="px-2 py-1 text-xs bg-pink-500/20 text-pink-400 rounded border border-pink-500/30">
                    {tech}
                  </span>
                ))}
              </div>
              
              <div className="flex space-x-4">
                {/* REPLACE: Add your project links */}
                <a href="#" className="flex items-center space-x-1 text-pink-500 hover:text-pink-400 transition-colors">
                  <Github size={16} />
                  <span className="text-sm">Code</span>
                </a>
                <a href="#" className="flex items-center space-x-1 text-pink-500 hover:text-pink-400 transition-colors">
                  <ExternalLink size={16} />
                  <span className="text-sm">Live</span>
                </a>
              </div>
            </div>

            {/* Project Card 2 */}
            <div className="bg-black/50 border border-pink-500/30 rounded-lg p-6 hover:border-pink-500 transition-all duration-300 hover:scale-105 group">
              <div className="h-48 bg-gradient-to-r from-purple-600/20 to-pink-500/20 rounded-lg mb-4 flex items-center justify-center">
                {/* REPLACE: Add project image here */}
                <Code size={40} className="text-purple-500 group-hover:scale-110 transition-transform duration-300" />
              </div>
              
              <h3 className="text-xl font-bold text-purple-500 mb-2">
                {/* REPLACE: Add project title */}
                AI Chat Bot
              </h3>
              
              <p className="text-gray-300 mb-4 text-sm">
                {/* REPLACE: Add project description */}
                An intelligent chatbot powered by machine learning with natural language processing capabilities.
              </p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {/* REPLACE: Add technologies used */}
                {['Python', 'TensorFlow', 'Flask'].map((tech) => (
                  <span key={tech} className="px-2 py-1 text-xs bg-purple-500/20 text-purple-400 rounded border border-purple-500/30">
                    {tech}
                  </span>
                ))}
              </div>
              
              <div className="flex space-x-4">
                {/* REPLACE: Add your project links */}
                <a href="#" className="flex items-center space-x-1 text-purple-500 hover:text-purple-400 transition-colors">
                  <Github size={16} />
                  <span className="text-sm">Code</span>
                </a>
                <a href="#" className="flex items-center space-x-1 text-purple-500 hover:text-purple-400 transition-colors">
                  <ExternalLink size={16} />
                  <span className="text-sm">Demo</span>
                </a>
              </div>
            </div>

            {/* Project Card 3 */}
            <div className="bg-black/50 border border-pink-500/30 rounded-lg p-6 hover:border-pink-500 transition-all duration-300 hover:scale-105 group">
              <div className="h-48 bg-gradient-to-r from-pink-500/20 to-purple-600/20 rounded-lg mb-4 flex items-center justify-center">
                {/* REPLACE: Add project image here */}
                <User size={40} className="text-pink-500 group-hover:scale-110 transition-transform duration-300" />
              </div>
              
              <h3 className="text-xl font-bold text-pink-500 mb-2">
                {/* REPLACE: Add project title */}
                Portfolio Website
              </h3>
              
              <p className="text-gray-300 mb-4 text-sm">
                {/* REPLACE: Add project description */}
                A responsive portfolio website with smooth animations and modern cyberpunk design.
              </p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {/* REPLACE: Add technologies used */}
                {['React', 'Tailwind', 'Framer Motion'].map((tech) => (
                  <span key={tech} className="px-2 py-1 text-xs bg-pink-500/20 text-pink-400 rounded border border-pink-500/30">
                    {tech}
                  </span>
                ))}
              </div>
              
              <div className="flex space-x-4">
                {/* REPLACE: Add your project links */}
                <a href="#" className="flex items-center space-x-1 text-pink-500 hover:text-pink-400 transition-colors">
                  <Github size={16} />
                  <span className="text-sm">Code</span>
                </a>
                <a href="#" className="flex items-center space-x-1 text-pink-500 hover:text-pink-400 transition-colors">
                  <ExternalLink size={16} />
                  <span className="text-sm">Live</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section id="achievements" className="min-h-screen py-20 bg-gray-900/30 relative">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-5xl font-bold mb-16 text-center bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
            Achievements & Milestones
          </h2>
          
          {/* Achievement Stats */}
          <div className="grid md:grid-cols-4 gap-8 mb-16">
            <div className="text-center p-6 border border-pink-500/30 rounded-lg bg-black/30 hover:border-pink-500 transition-all duration-300 hover:scale-105">
              <div className="text-4xl font-bold text-pink-500 mb-2 animate-pulse">
                {/* REPLACE: Add your project count */}
                50+
              </div>
              <p className="text-gray-300 text-sm">Projects Completed</p>
            </div>
            
            <div className="text-center p-6 border border-purple-500/30 rounded-lg bg-black/30 hover:border-purple-500 transition-all duration-300 hover:scale-105">
              <div className="text-4xl font-bold text-purple-500 mb-2 animate-pulse" style={{ animationDelay: '0.5s' }}>
                {/* REPLACE: Add your experience years */}
                5+
              </div>
              <p className="text-gray-300 text-sm">Years Experience</p>
            </div>
            
            <div className="text-center p-6 border border-pink-500/30 rounded-lg bg-black/30 hover:border-pink-500 transition-all duration-300 hover:scale-105">
              <div className="text-4xl font-bold text-pink-500 mb-2 animate-pulse" style={{ animationDelay: '1s' }}>
                {/* REPLACE: Add your client count */}
                25+
              </div>
              <p className="text-gray-300 text-sm">Happy Clients</p>
            </div>
            
            <div className="text-center p-6 border border-purple-500/30 rounded-lg bg-black/30 hover:border-purple-500 transition-all duration-300 hover:scale-105">
              <div className="text-4xl font-bold text-purple-500 mb-2 animate-pulse" style={{ animationDelay: '1.5s' }}>
                {/* REPLACE: Add your awards count */}
                10+
              </div>
              <p className="text-gray-300 text-sm">Awards Won</p>
            </div>
          </div>

          {/* Major Achievements */}
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Achievement Card 1 */}
            <div className="bg-gradient-to-r from-pink-500/10 to-purple-600/10 border border-pink-500/30 rounded-lg p-8 hover:border-pink-500 transition-all duration-300 hover:scale-105 group backdrop-blur-sm">
              <div className="flex items-start space-x-4">
                <div className="w-16 h-16 bg-gradient-to-r from-pink-500/20 to-purple-600/20 rounded-full flex items-center justify-center border border-pink-500/30 group-hover:border-pink-500 transition-all duration-300 flex-shrink-0">
                  {/* REPLACE: Add achievement icon */}
                  <ExternalLink size={32} className="text-pink-500 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="flex-grow">
                  <h3 className="text-2xl font-bold text-pink-500 mb-2">
                    {/* REPLACE: Add achievement title */}
                    Best Developer Award 2024
                  </h3>
                  <p className="text-gray-300 mb-3 leading-relaxed">
                    {/* REPLACE: Add achievement description */}
                    Recognized as the "Best Full Stack Developer" by TechCorp for outstanding performance and innovative solutions that increased client satisfaction by 40%.
                  </p>
                  <div className="flex items-center space-x-2 text-sm">
                    <span className="px-3 py-1 bg-pink-500/20 text-pink-400 rounded-full border border-pink-500/30">
                      {/* REPLACE: Add achievement category */}
                      Professional Award
                    </span>
                    <span className="text-gray-400">
                      {/* REPLACE: Add achievement date */}
                      December 2024
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Achievement Card 2 */}
            <div className="bg-gradient-to-r from-purple-600/10 to-pink-500/10 border border-purple-500/30 rounded-lg p-8 hover:border-purple-500 transition-all duration-300 hover:scale-105 group backdrop-blur-sm">
              <div className="flex items-start space-x-4">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-600/20 to-pink-500/20 rounded-full flex items-center justify-center border border-purple-500/30 group-hover:border-purple-500 transition-all duration-300 flex-shrink-0">
                  {/* REPLACE: Add achievement icon */}
                  <Code size={32} className="text-purple-500 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="flex-grow">
                  <h3 className="text-2xl font-bold text-purple-500 mb-2">
                    {/* REPLACE: Add achievement title */}
                    Open Source Contributor
                  </h3>
                  <p className="text-gray-300 mb-3 leading-relaxed">
                    {/* REPLACE: Add achievement description */}
                    Contributed to 15+ major open source projects with over 500+ stars on GitHub. Active maintainer of popular React component library used by 10k+ developers.
                  </p>
                  <div className="flex items-center space-x-2 text-sm">
                    <span className="px-3 py-1 bg-purple-500/20 text-purple-400 rounded-full border border-purple-500/30">
                      {/* REPLACE: Add achievement category */}
                      Open Source
                    </span>
                    <span className="text-gray-400">
                      {/* REPLACE: Add achievement date */}
                      Ongoing
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Achievement Card 3 */}
            <div className="bg-gradient-to-r from-pink-500/10 to-purple-600/10 border border-pink-500/30 rounded-lg p-8 hover:border-pink-500 transition-all duration-300 hover:scale-105 group backdrop-blur-sm">
              <div className="flex items-start space-x-4">
                <div className="w-16 h-16 bg-gradient-to-r from-pink-500/20 to-purple-600/20 rounded-full flex items-center justify-center border border-pink-500/30 group-hover:border-pink-500 transition-all duration-300 flex-shrink-0">
                  {/* REPLACE: Add achievement icon */}
                  <User size={32} className="text-pink-500 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="flex-grow">
                  <h3 className="text-2xl font-bold text-pink-500 mb-2">
                    {/* REPLACE: Add achievement title */}
                    Hackathon Champion
                  </h3>
                  <p className="text-gray-300 mb-3 leading-relaxed">
                    {/* REPLACE: Add achievement description */}
                    Won 1st place in CyberHack 2024, developing an AI-powered cybersecurity solution in just 48 hours, competing against 200+ teams worldwide.
                  </p>
                  <div className="flex items-center space-x-2 text-sm">
                    <span className="px-3 py-1 bg-pink-500/20 text-pink-400 rounded-full border border-pink-500/30">
                      {/* REPLACE: Add achievement category */}
                      Competition
                    </span>
                    <span className="text-gray-400">
                      {/* REPLACE: Add achievement date */}
                      September 2024
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Achievement Card 4 */}
            <div className="bg-gradient-to-r from-purple-600/10 to-pink-500/10 border border-purple-500/30 rounded-lg p-8 hover:border-purple-500 transition-all duration-300 hover:scale-105 group backdrop-blur-sm">
              <div className="flex items-start space-x-4">
                <div className="w-16 h-16 bg-gradient-to-r from-purple-600/20 to-pink-500/20 rounded-full flex items-center justify-center border border-purple-500/30 group-hover:border-purple-500 transition-all duration-300 flex-shrink-0">
                  {/* REPLACE: Add achievement icon */}
                  <Briefcase size={32} className="text-purple-500 group-hover:scale-110 transition-transform duration-300" />
                </div>
                <div className="flex-grow">
                  <h3 className="text-2xl font-bold text-purple-500 mb-2">
                    {/* REPLACE: Add achievement title */}
                    Tech Speaker & Mentor
                  </h3>
                  <p className="text-gray-300 mb-3 leading-relaxed">
                    {/* REPLACE: Add achievement description */}
                    Delivered keynote speeches at 5 major tech conferences and mentored 50+ junior developers, helping them advance their careers in technology.
                  </p>
                  <div className="flex items-center space-x-2 text-sm">
                    <span className="px-3 py-1 bg-purple-500/20 text-purple-400 rounded-full border border-purple-500/30">
                      {/* REPLACE: Add achievement category */}
                      Community
                    </span>
                    <span className="text-gray-400">
                      {/* REPLACE: Add achievement date */}
                      2023-2024
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Certifications */}
          <div className="text-center">
            <h3 className="text-3xl font-bold mb-8 bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
              Certifications & Credentials
            </h3>
            
            <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
              {/* REPLACE: Add your certifications */}
              {[
                'AWS Certified Solutions Architect',
                'Google Cloud Professional',
                'Certified Ethical Hacker (CEH)',
                'React Developer Certification',
                'Kubernetes Administrator',
                'Scrum Master Certified'
              ].map((cert, index) => (
                <div 
                  key={cert} 
                  className="px-6 py-3 bg-gradient-to-r from-pink-500/20 to-purple-600/20 border border-pink-500/30 rounded-full text-sm text-gray-300 hover:border-pink-500 transition-all duration-300 hover:scale-105 backdrop-blur-sm"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {cert}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Hobbies Section */}
      <section id="hobbies" className="min-h-screen py-20 relative">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-5xl font-bold mb-16 text-center bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
            Beyond Code
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Hobby Card 1 */}
            <div className="bg-black/50 border border-pink-500/30 rounded-lg p-6 hover:border-pink-500 transition-all duration-300 hover:scale-105 group text-center">
              <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-pink-500/20 to-purple-600/20 rounded-full flex items-center justify-center border border-pink-500/30 group-hover:border-pink-500 transition-all duration-300">
                {/* REPLACE: Add hobby icon or image */}
                <Code size={40} className="text-pink-500 group-hover:scale-110 transition-transform duration-300" />
                {/* Example icons: Camera, Music, Gamepad2, Dumbbell, Book, Plane, etc. */}
              </div>
              
              <h3 className="text-xl font-bold text-pink-500 mb-2">
                {/* REPLACE: Add hobby title */}
                Gaming
              </h3>
              
              <p className="text-gray-300 text-sm leading-relaxed">
                {/* REPLACE: Add hobby description */}
                Exploring virtual worlds and mastering complex game mechanics. Love strategy games and competitive esports.
              </p>
            </div>

            {/* Hobby Card 2 */}
            <div className="bg-black/50 border border-purple-500/30 rounded-lg p-6 hover:border-purple-500 transition-all duration-300 hover:scale-105 group text-center">
              <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-purple-600/20 to-pink-500/20 rounded-full flex items-center justify-center border border-purple-500/30 group-hover:border-purple-500 transition-all duration-300">
                {/* REPLACE: Add hobby icon or image */}
                <User size={40} className="text-purple-500 group-hover:scale-110 transition-transform duration-300" />
              </div>
              
              <h3 className="text-xl font-bold text-purple-500 mb-2">
                {/* REPLACE: Add hobby title */}
                Photography
              </h3>
              
              <p className="text-gray-300 text-sm leading-relaxed">
                {/* REPLACE: Add hobby description */}
                Capturing moments through the lens. Specializing in urban photography and night cityscapes.
              </p>
            </div>

            {/* Hobby Card 3 */}
            <div className="bg-black/50 border border-pink-500/30 rounded-lg p-6 hover:border-pink-500 transition-all duration-300 hover:scale-105 group text-center">
              <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-pink-500/20 to-purple-600/20 rounded-full flex items-center justify-center border border-pink-500/30 group-hover:border-pink-500 transition-all duration-300">
                {/* REPLACE: Add hobby icon or image */}
                <Briefcase size={40} className="text-pink-500 group-hover:scale-110 transition-transform duration-300" />
              </div>
              
              <h3 className="text-xl font-bold text-pink-500 mb-2">
                {/* REPLACE: Add hobby title */}
                Music Production
              </h3>
              
              <p className="text-gray-300 text-sm leading-relaxed">
                {/* REPLACE: Add hobby description */}
                Creating electronic beats and ambient soundscapes. Love experimenting with synthesizers and digital audio.
              </p>
            </div>

            {/* Hobby Card 4 */}
            <div className="bg-black/50 border border-purple-500/30 rounded-lg p-6 hover:border-purple-500 transition-all duration-300 hover:scale-105 group text-center">
              <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-purple-600/20 to-pink-500/20 rounded-full flex items-center justify-center border border-purple-500/30 group-hover:border-purple-500 transition-all duration-300">
                {/* REPLACE: Add hobby icon or image */}
                <MessageCircle size={40} className="text-purple-500 group-hover:scale-110 transition-transform duration-300" />
              </div>
              
              <h3 className="text-xl font-bold text-purple-500 mb-2">
                {/* REPLACE: Add hobby title */}
                Fitness
              </h3>
              
              <p className="text-gray-300 text-sm leading-relaxed">
                {/* REPLACE: Add hobby description */}
                Maintaining physical and mental balance through regular workouts and mindfulness practices.
              </p>
            </div>
          </div>

          {/* Additional Hobbies Row */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-8 max-w-4xl mx-auto">
            {/* Hobby Card 5 */}
            <div className="bg-black/50 border border-pink-500/30 rounded-lg p-6 hover:border-pink-500 transition-all duration-300 hover:scale-105 group text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-pink-500/20 to-purple-600/20 rounded-full flex items-center justify-center border border-pink-500/30 group-hover:border-pink-500 transition-all duration-300">
                {/* REPLACE: Add hobby icon or image */}
                <ExternalLink size={32} className="text-pink-500 group-hover:scale-110 transition-transform duration-300" />
              </div>
              
              <h3 className="text-lg font-bold text-pink-500 mb-2">
                {/* REPLACE: Add hobby title */}
                Reading
              </h3>
              
              <p className="text-gray-300 text-sm leading-relaxed">
                {/* REPLACE: Add hobby description */}
                Diving into sci-fi novels and tech blogs to stay inspired and informed.
              </p>
            </div>

            {/* Hobby Card 6 */}
            <div className="bg-black/50 border border-purple-500/30 rounded-lg p-6 hover:border-purple-500 transition-all duration-300 hover:scale-105 group text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-purple-600/20 to-pink-500/20 rounded-full flex items-center justify-center border border-purple-500/30 group-hover:border-purple-500 transition-all duration-300">
                {/* REPLACE: Add hobby icon or image */}
                <Github size={32} className="text-purple-500 group-hover:scale-110 transition-transform duration-300" />
              </div>
              
              <h3 className="text-lg font-bold text-purple-500 mb-2">
                {/* REPLACE: Add hobby title */}
                Travel
              </h3>
              
              <p className="text-gray-300 text-sm leading-relaxed">
                {/* REPLACE: Add hobby description */}
                Exploring new cultures and finding inspiration in different landscapes.
              </p>
            </div>

            {/* Hobby Card 7 */}
            <div className="bg-black/50 border border-pink-500/30 rounded-lg p-6 hover:border-pink-500 transition-all duration-300 hover:scale-105 group text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-pink-500/20 to-purple-600/20 rounded-full flex items-center justify-center border border-pink-500/30 group-hover:border-pink-500 transition-all duration-300">
                {/* REPLACE: Add hobby icon or image */}
                <Mail size={32} className="text-pink-500 group-hover:scale-110 transition-transform duration-300" />
              </div>
              
              <h3 className="text-lg font-bold text-pink-500 mb-2">
                {/* REPLACE: Add hobby title */}
                Cooking
              </h3>
              
              <p className="text-gray-300 text-sm leading-relaxed">
                {/* REPLACE: Add hobby description */}
                Experimenting with fusion cuisines and creating culinary masterpieces.
              </p>
            </div>
          </div>

          {/* Fun Quote */}
          <div className="text-center mt-16">
            <div className="max-w-2xl mx-auto p-8 border border-pink-500/30 rounded-lg bg-gradient-to-r from-pink-500/10 to-purple-600/10 backdrop-blur-sm">
              <p className="text-xl text-gray-300 italic mb-4">
                {/* REPLACE: Add your personal quote or motto */}
                "Life is more than just code - it's about finding balance, inspiration, and joy in every pixel of existence."
              </p>
              <p className="text-pink-500 font-bold">
                {/* REPLACE: Add your name */}
                - Your Name
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="min-h-screen py-20 relative bg-gray-900/50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-5xl font-bold mb-8 bg-gradient-to-r from-pink-500 to-purple-600 bg-clip-text text-transparent">
            Get In Touch
          </h2>
          
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            {/* REPLACE: Add your contact message */}
            Ready to collaborate on your next project? Let's create something amazing together in the digital realm.
          </p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="p-6 border border-pink-500/30 rounded-lg hover:border-pink-500 transition-all duration-300">
              <Mail size={40} className="text-pink-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-pink-500 mb-2">Email</h3>
              <p className="text-gray-300">
                {/* REPLACE: Add your email */}
                your.email@domain.com
              </p>
            </div>

            <div className="p-6 border border-pink-500/30 rounded-lg hover:border-pink-500 transition-all duration-300">
              <MessageCircle size={40} className="text-purple-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-purple-500 mb-2">Social</h3>
              <p className="text-gray-300">
                {/* REPLACE: Add your social handle */}
                @your_handle
              </p>
            </div>

            <div className="p-6 border border-pink-500/30 rounded-lg hover:border-pink-500 transition-all duration-300">
              <Github size={40} className="text-pink-500 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-pink-500 mb-2">GitHub</h3>
              <p className="text-gray-300">
                {/* REPLACE: Add your GitHub username */}
                github.com/yourusername
              </p>
            </div>
          </div>

          <button className="px-8 py-4 bg-gradient-to-r from-pink-500 to-purple-600 text-white font-bold rounded-lg hover:from-pink-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 animate-pulse">
            {/* REPLACE: Add your preferred contact method */}
            Let's Connect
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-pink-500/30 text-center">
        <p className="text-gray-400">
          {/* REPLACE: Add your copyright text */}
          © 2025 Your Name. Crafted in the cyber realm.
        </p>
      </footer>

      <style jsx>{`
        .typewriter {
          overflow: hidden;
          border-right: 3px solid #ec4899;
          white-space: nowrap;
          margin: 0 auto;
          animation: typing 3s steps(40, end), blink-caret 0.75s step-end infinite;
        }

        @keyframes typing {
          from { width: 0; }
          to { width: 100%; }
        }

        @keyframes blink-caret {
          from, to { border-color: transparent; }
          50% { border-color: #ec4899; }
        }

        html {
          scroll-behavior: smooth;
        }

        /* Custom scrollbar */
        ::-webkit-scrollbar {
          width: 8px;
        }

        ::-webkit-scrollbar-track {
          background: #000;
        }

        ::-webkit-scrollbar-thumb {
          background: linear-gradient(to bottom, #ec4899, #9333ea);
          border-radius: 4px;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(to bottom, #db2777, #7c3aed);
        }
      `}</style>
    </div>
  );
};

export default Portfolio;
