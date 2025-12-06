import { FC } from 'react';

type Skill = { name: string; iconDark: string; iconLight: string };

type Props = { t: any; darkMode: boolean; language?: string };

const Card: FC<{ item: Skill; darkMode: boolean }> = ({ item, darkMode }) => {
  const src = darkMode ? item.iconLight : item.iconDark; // rule: dark theme uses '-white' icons (iconLight)
  return (
    <div className={`skills-card group animate-card-float-slow`}> 
      <div className="p-5 rounded-lg w-full flex flex-col items-center justify-center">
        <div className="w-16 h-16 mb-3 flex items-center justify-center">
          <img
            src={src}
            alt={item.name}
            className="w-full h-full object-contain"
            onError={(e) => {
              console.error(`Erro ao carregar: ${src}`);
              // esconder imagem para evitar mostrar alt como texto
              (e.currentTarget as HTMLImageElement).style.display = 'none';
            }}
          />
        </div>
        <div className={`text-sm font-medium animate-subtle ${darkMode ? 'text-gray-200' : 'text-gray-900'}`}>{item.name}</div>
      </div>
    </div>
  );
};

export default function Skills({ t, darkMode, language = 'pt' }: Props) {
  const skills = t?.skills;
  if (!skills) return null;

  return (
    <section id="skills" className={`py-20 relative ${darkMode ? 'bg-black' : 'bg-white'} ${darkMode ? 'dark' : 'light'}`}>
      <div className="container mx-auto px-4">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 font-display">
          <span className={`relative z-10 inline-block hover:scale-105 transition-transform duration-300 ${darkMode ? 'text-white' : 'text-black'}`}>
            {skills.title}
            <div className={`absolute -inset-2 blur-2xl opacity-75 -z-10 ${darkMode ? 'bg-gradient-to-r from-purple-800 via-purple-600 to-purple-500' : 'bg-[#8a75ff] animate-pulse-slow'}`}></div>
          </span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className={`mb-4 text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{language === 'en' ? 'Languages' : 'Linguagens'}</h3>
            <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-3 gap-4">
              {skills.languages.map((item: Skill, idx: number) => (
                <Card key={idx} item={item} darkMode={darkMode} />
              ))}
            </div>
          </div>

          <div>
            <h3 className={`mb-4 text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>{language === 'en' ? 'Databases' : 'Banco de Dados'}</h3>
            <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-3 gap-4">
              {skills.databases.map((item: Skill, idx: number) => (
                <Card key={idx} item={item} darkMode={darkMode} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

