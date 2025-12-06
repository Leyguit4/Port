import { useState, useEffect } from 'react';
import { Globe, Moon, Sun, ChevronDown } from 'lucide-react';
import translations from './translations';
import { VideoCard } from './components/VideoCard';
import Skills from './components/Skills';
import MatrixBackground from './components/MatrixBackground';
import TicketsVideo from './components/Video/Tickets.mp4';
import FormVideo from './components/Video/Form.mp4';
import UnbanVideo from './components/Video/UnbanForm.mp4';
import RankingVideo from './components/Video/ranking.mp4';
import MetadinhasVideo from './components/Video/Metadinha.mp4';
import JogoEspiaoVideo from './components/Video/JogoEspião.mp4';
import DancaCVideo from './components/Video/DançaC.mp4';
import CallPrivadaVideo from './components/Video/CallPrivada.mp4';
import VKVideo from './components/Video/VK.mp4';

function App() {
  const [language, setLanguage] = useState('en');
  const [darkMode, setDarkMode] = useState(true); 
  const [activeSection, setActiveSection] = useState('about');
  const [isTyping, setIsTyping] = useState(true);
  const [typedText, setTypedText] = useState('');
  
  const t = translations[language];
  
  // Toggle dark mode
  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };
  
  // Toggle language
  const toggleLanguage = () => {
    setLanguage(language === 'pt' ? 'en' : 'pt');
  };
  
  // Typing effect melhorado para evitar erros de digitação
  useEffect(() => {
    const text = t.hero.typingText;
    let i = 0;
    let currentText = '';
    setTypedText('');
    setIsTyping(true);
    
    const typing = setInterval(() => {
      if (i < text.length) {
        currentText += text[i];
        setTypedText(currentText);
        i++;
      } else {
        clearInterval(typing);
        setIsTyping(false);
        
        // Reset after 3 seconds
        setTimeout(() => {
          setIsTyping(true);
          setTypedText('');
          i = 0;
          currentText = '';
        }, 3000);
      }
    }, 100);
    
    return () => clearInterval(typing);
  }, [language, t.hero.typingText]);

  // Handle scroll to set active section
  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section');
      let current = '';
      
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= sectionTop - 200) {
          current = section.getAttribute('id') || '';
        }
      });
      
      if (current) {
        setActiveSection(current);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  // Scroll to section
  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      window.scrollTo({
        top: section.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    // Atualiza o favicon dinamicamente
    const link = document.querySelector("link[rel~='icon']") as HTMLLinkElement;
    if (link) {
      // usar favicon na pasta public (ex: public/favicon.ico)
      link.href = '/favicon.ico';
    } else {
      const newLink = document.createElement('link');
      newLink.rel = 'shortcut icon';
      newLink.type = 'image/x-icon';
      newLink.href = '/favicon.ico';
      document.head.appendChild(newLink);
    }
  }, []);

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-black dark' : 'bg-white light'} transition-colors duration-300`}>
      {/* Favicon is added via useEffect */}
      
      {/* Header */}
      <header className={`fixed w-full z-50 ${
        darkMode 
          ? 'bg-black/80 text-white' 
          : 'bg-white/80 text-gray-900'
      } backdrop-blur-sm shadow-md transition-colors duration-300`}>
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center">
            <div className="header-logo" role="button" tabIndex={0} onClick={() => scrollToSection('about')} onKeyDown={(e) => { if (e.key === 'Enter') scrollToSection('about'); }}>
              <img src={darkMode ? 'https://imgur.com/G9MFKWH.png' : 'https://imgur.com/Y3cUsrt.png'} alt="Leyga Logo" />
            </div>
            <div className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-purple-700'}`}>
              {language === 'pt' ? 'Contrate-já!' : 'Hire now!'}
            </div>
          </div>
          
          <nav className="hidden md:flex items-center space-x-6">
            <button 
              onClick={() => scrollToSection('about')} 
              className={`${activeSection === 'about' ? 'text-red-500' : darkMode ? 'text-gray-300' : 'text-gray-700'} hover:text-red-300 transition-colors`}
            >
              {t.nav.about}
            </button>
            <button 
              onClick={() => scrollToSection('portfolio')} 
              className={`${activeSection === 'portfolio' ? 'text-red-500' : darkMode ? 'text-gray-300' : 'text-gray-700'} hover:text-red-300 transition-colors`}
            >
              {t.nav.portfolio}
            </button>
            <button 
              onClick={() => scrollToSection('skills')}
              className={`${activeSection === 'skills' ? 'text-red-500' : darkMode ? 'text-gray-300' : 'text-gray-700'} hover:text-red-300 transition-colors`}
            >
              {language === 'pt' ? 'Habilidades' : 'Skills'}
            </button>
            <button 
              onClick={() => scrollToSection('contact')} 
              className={`${activeSection === 'contact' ? 'text-red-500' : darkMode ? 'text-gray-300' : 'text-gray-700'} hover:text-red-300 transition-colors`}
            >
              {t.nav.contact}
            </button>
          </nav>
          
          <div className="flex items-center space-x-4">
            <button 
              onClick={toggleLanguage}
              className={`flex items-center space-x-2 px-3 py-1 rounded-full transition-all duration-300 transform hover:scale-105 ${
                darkMode
                  ? 'bg-[#090909] border border-purple-500/50 text-white'
                  : 'bg-white shadow-2xl border-2 border-purple-200 text-gray-900'
              }`}
            >
              <Globe size={16} />
              <span className="font-medium">
                {language === 'pt' ? 'PT-BR' : 'EN-US'}
              </span>
              <ChevronDown size={12} />
            </button>
            
            <button 
              onClick={toggleDarkMode}
              className={`p-2 rounded-full transition-colors duration-300 ${
                darkMode
                  ? 'bg-[#090909] border border-purple-500/50 text-white'
                  : 'bg-white shadow-2xl border-2 border-purple-200 text-gray-900'
              }`}
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="about" className="pt-32 pb-20 md:pt-40 md:pb-32 relative">
        <MatrixBackground darkMode={darkMode} />
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col md:flex-row items-center">
            <div className="md:w-1/2 mb-10 md:mb-0">
              <div className="space-y-2">
                <h1 className={`text-xl md:text-2xl lg:text-3xl font-bold tracking-tight ${
                  darkMode ? 'text-white' : 'text-gray-900'
                }`}>
                  <span className={darkMode 
                    ? 'text-white' 
                    : 'text-black'
                  }>
                    {t.hero.greeting}
                  </span>
                  {' '}
                  <span className={`${
                    darkMode
                      ? 'text-white'
                      : 'text-black'
                  } inline-block`}>
                    Leyga
                  </span>
                </h1>
              </div>

              <div className="glass-panel tech-mono slow-reveal mb-6 mt-10">
                <div className="h-16">
                  <p className={`text-xl md:text-2xl relative ${
                    darkMode ? 'text-white' : 'text-gray-900'
                  }`}>
                    {typedText}
                    {isTyping && <span className={`inline-block w-2 h-6 ml-1 ${darkMode ? 'bg-white' : 'bg-purple-700'} animate-pulse`}></span>}
                  </p>
                </div>
                <p className={`text-lg mt-4 ${darkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                  {t.hero.description}
                </p>
              </div>
              <button 
                onClick={() => scrollToSection('portfolio')}
                className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 hover:shadow ${
                  darkMode
                    ? 'bg-[#090909] border border-purple-500/50 text-white'
                    : 'bg-white/25 backdrop-blur-xl border border-purple-500/30 shadow-[0_8px_32px_rgba(31,38,135,0.15)] text-purple-600'
                }`}
              >
                {t.hero.cta}
                <ChevronDown className="inline ml-2" size={18} />
              </button>
            </div>
            <div className="md:w-1/2 flex justify-center">
              <div className="relative w-64 h-64 md:w-80 md:h-80">
                <img
                  src={darkMode
                    ? "https://imgur.com/G9MFKWH.png" // Logo para tema escuro
                    : "https://imgur.com/Y3cUsrt.png" // Logo para tema claro - você pode trocar pela versão clara
                  }
                  alt="Leyga Logo"
                  className={`w-full h-full object-contain transform hover:scale-105 transition-transform duration-300 animate-logo-float ${
                    darkMode
                      ? 'drop-shadow-[0_0_18px_rgba(0,0,0,0.5)]'
                      : 'drop-shadow-[0_0_18px_rgba(99,102,241,0.25)]'
                  }`}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section id="portfolio" className={`py-20 ${
        darkMode 
          ? 'bg-black' 
          : 'bg-gradient-to-b from-white via-purple-50 to-white'
      }`}>
        <div className="container mx-auto px-4">
          {/* Título com estilo igual ao "Entre em Contato" */}
          <h2 className={`text-4xl md:text-5xl font-bold text-center mb-16 relative`}>
            <span className={`
              ${darkMode 
                ? 'text-white text-stroke-2 text-stroke-purple-600' 
                : 'text-black text-stroke-2 text-stroke-purple-600 drop-shadow-[0_0_12px_rgba(147,51,234,0.45)]'
              } 
              relative z-10 
              hover:scale-105 
              transition-transform duration-300 
              inline-block
              font-display
              tracking-wide
              ${!darkMode && 'text-black'}
            `}>
              {t.portfolio.title}
              <div className={`
                absolute -inset-2
                blur-2xl opacity-75
                -z-10
                ${darkMode
                  ? 'bg-gradient-to-r from-purple-700 via-purple-600 to-purple-500 animate-pulse-slow'
                  : 'bg-[#8a75ff] animate-pulse-slow'
                }
              `}/>
            </span>
          </h2>

          {/* Grid de VideoCards (usar vídeos locais) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {(() => {
              const videoSources = [
                TicketsVideo,
                FormVideo,
                UnbanVideo,
                RankingVideo,
                MetadinhasVideo,
                JogoEspiaoVideo,
                DancaCVideo,
                CallPrivadaVideo,
                VKVideo,
              ];

              return t.portfolio.projects.map((project, index) => (
                <VideoCard
                  key={index}
                  title={project.title}
                  icon={darkMode ? project.iconLight ?? project.iconDark : project.iconDark ?? project.iconLight}
                  description={project.description}
                  darkMode={darkMode}
                  videoSrc={videoSources[index]}
                />
              ));
            })()}
          </div>

          {/* Texto promocional animado */}
          <div className="mt-16 text-center max-w-4xl mx-auto px-4">
            <p className={`text-lg md:text-xl leading-relaxed animate-float ${
              darkMode ? 'text-gray-300' : 'text-gray-900'
            }`}>
              {language === 'pt' ? (
                <span className="relative">
                  Aproveite nossas diversas funcionalidades exclusivas, como{' '}
                  <strong className={`text-purple-700 font-semibold`}>Temproles</strong>,{' '}
                  <strong className={`text-purple-700 font-semibold`}>Triggers</strong>{' '}
                  e muito mais. Não perca essa oportunidade! Estamos com promoções imperdíveis e preços acessíveis.{' '}
                  <strong className={`text-purple-700 font-semibold`}>Dê um upgrade na sua comunidade agora mesmo!</strong>{' '}
                  Entre em contato e faça seu orçamento.
                </span>
              ) : (
                <span className="relative">
                  Take advantage of our exclusive features, such as{' '}
                  <strong className={`text-purple-700 font-semibold`}>Temproles</strong>,{' '}
                  <strong className={`text-purple-700 font-semibold`}>Triggers</strong>,{' '}
                  and much more. Don't miss this opportunity! We have amazing deals and affordable prices.{' '}
                  <strong className={`text-purple-700 font-semibold`}>Upgrade your community now!</strong>{' '}
                  Contact us and get your quote.
                </span>
              )}
            </p>
          </div>

          {/* Communities Section - Visible in both themes */}
          <div className="mt-24 text-center max-w-4xl mx-auto px-4">
            {/* Animated Title */}
            <h3 className={`text-6xl md:text-7xl lg:text-8xl font-bold mb-12 relative inline-block font-display animate-float ${
              darkMode ? 'text-white' : 'text-black'
            }`}>
              <span className={`
                relative z-10 
                bg-gradient-to-r 
                ${
                  darkMode 
                    ? 'from-purple-600 via-white to-transparent' 
                    : 'from-purple-600 via-black to-transparent'
                } 
                bg-clip-text text-transparent 
                animate-gradient-continuous 
                bg-[length:200%_auto] 
                transition-all duration-500
                tracking-wide
              `}>
                {language === 'pt' ? 'Comunidades que fiz trabalhos' : 'Communities I have worked for'}
              </span>
            </h3>

            {/* Circular Logos with Float Animation */}
            <div className="flex justify-center items-center gap-4 mt-8">
              <a 
                href="https://discord.com/channels/594296025561169926/800071013030821908"
                target="_blank"
                rel="noopener noreferrer"
                className="transform transition-transform hover:scale-110"
              >
                <img
                  src="/icons/AUB/Among_us_Brasil_.png"
                  alt="Among Us Brasil"
                  className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover animate-logo-float shadow-2xl hover:shadow-purple-500/50 transition-shadow duration-300"
                />
              </a>
              <a 
                href="https://domus.gg/"
                target="_blank"
                rel="noopener noreferrer"
                className="transform transition-transform hover:scale-110"
              >
                <img
                  src={darkMode ? "/icons/AUB/Domus-white.png" : "/icons/AUB/Domus-dark.png"}
                  alt="Domus GG"
                  className={`w-24 h-24 md:w-32 md:h-32 rounded-full object-cover animate-logo-float transition-shadow duration-300 ${
                    darkMode 
                      ? 'shadow-2xl hover:shadow-orange-500/50 active:shadow-orange-500/50' 
                      : 'hover:shadow-[0_20px_50px_rgba(249,115,22,0.5)] active:shadow-[0_20px_50px_rgba(249,115,22,0.5)]'
                  }`}
                />
              </a>
              <a 
                href="https://discord.com/channels/594296025561169926/800071013030821908"
                target="_blank"
                rel="noopener noreferrer"
                className="transform transition-transform hover:scale-110"
              >
                <img
                  src="/icons/AUB/Perola-Aub.png"
                  alt="Perola AUB"
                  className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover animate-logo-float shadow-2xl hover:shadow-purple-500/50 transition-shadow duration-300"
                />
              </a>
            </div>
          </div>
        </div>
      </section>

        {/* Skills Section */}
        <Skills t={t} darkMode={darkMode} language={language} />

        {/* Contact Section */}
      <section id="contact" className={`py-20 ${!darkMode && 'bg-gradient-to-r from-white to-purple-50 shadow-inner'}`}>
        {/* Título grande e animado */}
        <h2 className="text-6xl md:text-7xl font-bold text-center mb-16 relative">
          <span className={`
            ${darkMode 
              ? 'text-white text-stroke-2 text-stroke-purple-600' 
              : 'text-black text-stroke-2 text-stroke-purple-600'
            } 
            relative z-10 
            hover:scale-105 
            transition-transform duration-300 
            inline-block
            font-display
            ${!darkMode && 'text-black'}
          `}>
            {language === 'pt' ? 'Entre em Contato' : 'Get in Touch'}
              <div className={`
                absolute -inset-2
                blur-2xl opacity-75
                -z-10
                ${darkMode
                  ? 'bg-gradient-to-r from-purple-700 via-purple-600 to-purple-500 animate-pulse-slow'
                  : 'bg-[#8a75ff] animate-pulse-slow'
                }
              `}/>
          </span>
        </h2>
      
        <div className={`max-w-2xl mx-auto rounded-xl shadow-lg p-8 ${
          darkMode 
            ? 'bg-[#090909] text-gray-300 border border-purple-500/50' 
            : 'bg-white shadow-2xl border-2 border-purple-200'
        }`}>
          <p className="text-center mb-8 relative group overflow-hidden">
            {language === 'pt' ? (
              <span className="inline-block relative">
                {/* Efeito de fundo animado */}
                <span className={`absolute inset-0 ${
                  darkMode
                    ? 'bg-gradient-to-r from-purple-700/5 via-purple-500/5 to-purple-900/5'
                    : 'bg-white/50'
                } transform group-hover:scale-110 transition-transform duration-700 rounded-lg`}></span>
                
                {/* Texto com animação */}
                <span className={`relative inline-block px-4 py-2 group-hover:scale-105 transition-all duration-500 ${
                  darkMode ? 'text-gray-300' : 'text-gray-800'
                }`}>
                  Vamos transformar sua{' '}
                  <span className={`font-bold relative inline-block transform hover:scale-110 transition-transform ${
                    darkMode 
                      ? 'text-white hover:text-gray-200' 
                      : 'text-purple-600 hover:text-purple-500'
                  } after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-current after:transform after:scale-x-0 after:origin-left hover:after:scale-x-100 after:transition-transform after:duration-300`}>
                    ideia em realidade
                  </span>!{' '}
                  Entre em contato para{' '}
                  <span className={`font-bold relative inline-block transform hover:scale-110 transition-transform ${
                    darkMode 
                      ? 'text-blue-400 hover:text-blue-300' 
                      : 'text-indigo-600 hover:text-indigo-500'
                  } after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-current after:transform after:scale-x-0 after:origin-left hover:after:scale-x-100 after:transition-transform after:duration-300`}>
                    discutirmos seu projeto
                  </span>.
                </span>
              </span>
            ) : (
              <span className="inline-block relative">
                {/* Efeito de fundo animado */}
                <span className={`absolute inset-0 ${
                  darkMode
                    ? 'bg-gradient-to-r from-blue-500/5 via-purple-500/5 to-green-500/5'
                    : 'bg-gradient-to-r from-pink-100 via-purple-100 to-indigo-100'
                } transform group-hover:scale-110 transition-transform duration-700 rounded-lg`}></span>
                
                {/* Texto com animação */}
                <span className={`relative inline-block px-4 py-2 group-hover:scale-105 transition-all duration-500 ${
                  darkMode ? 'text-gray-300' : 'text-gray-800'
                }`}>
                  Let's turn your{' '}
                  <span className={`font-bold relative inline-block transform hover:scale-110 transition-transform ${
                    darkMode 
                      ? 'text-blue-400 hover:text-blue-300' 
                      : 'text-pink-600 hover:text-pink-500'
                  } after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-current after:transform after:scale-x-0 after:origin-left hover:after:scale-x-100 after:transition-transform after:duration-300`}>
                    idea into reality
                  </span>!{' '}
                  Get in touch to{' '}
                  <span className={`font-bold relative inline-block transform hover:scale-110 transition-transform ${
                    darkMode 
                      ? 'text-green-400 hover:text-green-300' 
                      : 'text-indigo-600 hover:text-indigo-500'
                  } after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-current after:transform after:scale-x-0 after:origin-left hover:after:scale-x-100 after:transition-transform after:duration-300`}>
                    discuss your project
                  </span>.
                </span>
              </span>
            )}
          </p>
          
          {/* Botões de contato */}
          <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-6">
            <a 
              href="https://discord.com/users/573676927018336267" 
              target="_blank" 
              rel="noopener noreferrer"
              className="group px-6 py-3 rounded-lg bg-[#5865F2] hover:bg-[#4752C4] text-white font-medium transition-colors duration-300 flex items-center"
            >
              <svg className="w-5 h-5 mr-2 transform transition-all duration-300 group-hover:-translate-y-0.5 group-hover:rotate-12 group-hover:scale-110" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
              </svg>
              Discord
            </a>
            <a
              href="https://github.com/leyguinha"
              target="_blank"
              rel="noopener noreferrer"
              className="group px-6 py-3 rounded-lg bg-[#24292e] hover:bg-[#1b1f23] text-white font-medium transition-colors duration-300 flex items-center"
            >
              <svg className="w-5 h-5 mr-2 transform transition-all duration-300 group-hover:-translate-y-0.5 group-hover:rotate-12 group-hover:scale-110" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.387.6.113.82-.26.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.757-1.333-1.757-1.089-.744.083-.729.083-.729 1.205.085 1.84 1.238 1.84 1.238 1.07 1.835 2.807 1.305 3.492.998.108-.776.418-1.305.762-1.605-2.665-.303-5.466-1.332-5.466-5.93 0-1.31.468-2.38 1.235-3.22-.123-.303-.536-1.523.117-3.176 0 0 1.008-.322 3.301 1.23a11.5 11.5 0 0 1 3.003-.404c1.02.005 2.045.138 3.003.404 2.291-1.552 3.297-1.23 3.297-1.23.655 1.653.242 2.873.12 3.176.77.84 1.233 1.91 1.233 3.22 0 4.61-2.804 5.624-5.476 5.92.43.372.815 1.102.815 2.222 0 1.605-.015 2.896-.015 3.287 0 .32.216.694.825.576C20.565 21.797 24 17.3 24 12 24 5.37 18.63 0 12 0z" />
              </svg>
              GitHub
            </a>
            {/* Botão de E-mail com link direto para o Gmail */}
            <a
              href={`https://mail.google.com/mail/?view=cm&fs=1&to=leyguinha@gmail.com&su=${encodeURIComponent(language === 'pt' ? "Orçamento" : "Hello!")}&body=${encodeURIComponent(
                language === 'pt' 
                  ? "Olá! Gostaria de saber mais sobre seus serviços!" 
                  : "Hello! I would like to know more about your services!"
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`group px-6 py-3 rounded-lg font-medium transition-all duration-300 flex items-center ${
                darkMode 
                  ? 'bg-purple-600 text-white hover:bg-purple-700' 
                  : 'bg-purple-600 text-white hover:bg-purple-700'
              }`}
            >
              <svg 
                className="w-5 h-5 mr-2 transform transition-all duration-300 group-hover:-translate-y-0.5 group-hover:rotate-12"
                fill="currentColor" 
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 2v.01L12 13 4 6.01V6h16zM4 18V8.236l8 6.764 8-6.764V18H4z" />
              </svg>
              {language === 'pt' ? 'E-mail' : 'Email'}
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-8 ${
        darkMode 
          ? 'bg-black' 
          : 'bg-white shadow-2xl border-2 border-purple-200'
      } text-gray-400`}>
        <div className="container mx-auto px-4 text-center">
          <p className="opacity-75 hover:opacity-100 transition-opacity">
            © 2025 Leyga - {t.footer.rights}
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;