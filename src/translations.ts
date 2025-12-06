interface Project {
  title: string;
  description: string;
  icon?: string;
  iconDark?: string;
  iconLight?: string;
}

interface Translation {
  nav: {
    about: string;
    portfolio: string;
    contact: string;
  };
  hero: {
    greeting: string;
    typingText: string;
    description: string;
    cta: string;
  };
  portfolio: {
    title: string;
    projects: Project[];
    promotionalText?: string;
  };
  contact: {
    title: string;
    description: string;
  };
  footer: {
    rights: string;
  };
  skills?: {
    title: string;
    languages: Array<{ name: string; iconDark: string; iconLight: string }>;
    databases: Array<{ name: string; iconDark: string; iconLight: string }>;
  };
}

interface Translations {
  [key: string]: Translation;
}

const translations: Translations = {
  pt: {
    nav: {
      about: 'Sobre',
      portfolio: 'Portfólio',
      contact: 'Contato'
    },
    hero: {
      greeting: 'Olá, eu sou',
      typingText: 'Sou apenas um cara Leygal pronto para trabalhar com você.',
      description: 'Desenvolvedor Full Stack especializado em criar experiências únicas e interativas, seja para Discord, Telegram, Whatsapp, site, entre outros. Não perca tempo e vamos transformar sua ideia em realidade com um preço acessível que cabe no seu bolso!',
      cta: 'Ver Projetos'
    },
    portfolio: {
      title: 'Projetos em Destaque',
      projects: [
        {
          title: 'Tickets',
          description: 'Sistema avançado de suporte com categorias, prioridades e métricas de atendimento. Ideal para grandes comunidades.',
          iconDark: '/icons/dark/ticket-dark.png',
          iconLight: '/icons/white/ticket.png'
        },
        {
          title: 'Forms',
          description: 'Formulários personalizáveis com diversos tipos de campos, validações e exportação de respostas em múltiplos formatos.',
          iconDark: '/icons/dark/exam-dark.png',
          iconLight: '/icons/white/exam.png'
        },
        {
          title: 'Unban',
          description: 'Sistema inteligente de solicitações de desbanimento com análise automática de histórico e tempo de punição.',
          iconDark: '/icons/dark/unlock-dark.png',
          iconLight: '/icons/white/unlock.png'
        },
        {
          title: 'Ranking',
          description: 'Sistema completo de níveis e classificações com recompensas automáticas, estatísticas e competições sazonais.',
          iconDark: '/icons/dark/ranking-dark.png',
          iconLight: '/icons/white/ranking.png'
        },
        {
          title: 'Metadinhas',
          description: 'Sistema único de pareamento de avatares para casais e amigos, com efeitos visuais e personalização avançada.',
          iconDark: '/icons/dark/two-hearts-dark.png',
          iconLight: '/icons/white/two-hearts.png'
        },
        {
          title: 'O Espião',
          description: 'Jogo social de dedução onde jogadores devem descobrir quem é o espião entre eles. Inclui mais de 100 cenários.',
          iconDark: '/icons/dark/spy-dark.png',
          iconLight: '/icons/white/spy.png'
        },
        {
          title: 'Dança das Cadeiras',
          description: 'Versão digital do clássico jogo, com sistema de eliminação automática e integração com canais de voz.',
          iconDark: '/icons/dark/swivel-chair-dark.png',
          iconLight: '/icons/white/swivel-chair.png'
        },
        {
          title: 'Call Privada',
          description: 'Sistema de call privada com controle de acesso, moderação e funcionalidades exclusivas para conversas privadas.',
          iconDark: '/icons/dark/CallPv-dark.png',
          iconLight: '/icons/white/callpv.png'
        },
        {
          title: 'VK',
          description: 'Sistema avançado de verificação e controle de acesso com múltiplos níveis de segurança e autenticação.',
          iconDark: '/icons/dark/vk-dark.png',
          iconLight: '/icons/white/vk.png'
        }
      ]
    },
    contact: {
      title: 'Entre em Contato',
      description: 'Vamos transformar sua ideia em realidade! Entre em contato para discutirmos seu projeto.'
    },
    footer: {
      rights: 'Todos os direitos reservados'
    }
    ,
    skills: {
      title: 'Habilidades',
      languages: [
        { name: 'JavaScript', iconDark: '/icons/Languages/dark/javascript-dark.png', iconLight: '/icons/Languages/white/javascript.png' },
        { name: 'TypeScript', iconDark: '/icons/Languages/dark/typescript-dark.png', iconLight: '/icons/Languages/white/typescript.png' },
        { name: 'Python', iconDark: '/icons/Languages/dark/python-dark.png', iconLight: '/icons/Languages/white/python.png' }
      ],
      databases: [
        { name: 'MongoDB', iconDark: '/icons/Databases/dark/MongoDB-dark.png', iconLight: '/icons/Databases/white/MongoDB-white.png' },
        { name: 'MySQL', iconDark: '/icons/Databases/dark/MySQL-dark.png', iconLight: '/icons/Databases/white/MySQL-white.png' },
        { name: 'SQLite', iconDark: '/icons/Databases/dark/Sqlite-dark.png', iconLight: '/icons/Databases/white/Sqlite-white.png' }
      ]
    }
  },
  en: {
    nav: {
      about: 'About',
      portfolio: 'Portfolio',
      contact: 'Contact'
    },
    hero: {
      greeting: "Hi, I'm",
      typingText: "I'm just a Leygal guy ready to work with you.",
      description: 'Full-Stack Developer specializing in creating unique and interactive experiences for Discord, Telegram, WhatsApp, websites, and more. Don’t waste time, and let’s turn your idea into reality at an affordable price that fits your budget!',
      cta: 'View Projects'
    },
    portfolio: {
      title: 'Featured Projects',
      projects: [
        {
          title: 'Tickets',
          description: 'Advanced support system with categories, priorities, and service metrics. Perfect for large communities.',
          iconDark: '/icons/dark/ticket-dark.png',
          iconLight: '/icons/white/ticket.png'
        },
        {
          title: 'Forms',
          description: 'Customizable forms with various field types, validations, and response export in multiple formats.',
          iconDark: '/icons/dark/exam-dark.png',
          iconLight: '/icons/white/exam.png'
        },
        {
          title: 'Unban',
          description: 'Smart unban request system with automatic history analysis and punishment time tracking.',
          iconDark: '/icons/dark/unlock-dark.png',
          iconLight: '/icons/white/unlock.png'
        },
        {
          title: 'Ranking',
          description: 'Complete leveling and ranking system with automatic rewards, statistics, and seasonal competitions.',
          iconDark: '/icons/dark/ranking-dark.png',
          iconLight: '/icons/white/ranking.png'
        },
        {
          title: 'Matching',
          description: 'Unique avatar matching system for couples and friends, with visual effects and advanced customization.',
          iconDark: '/icons/dark/two-hearts-dark.png',
          iconLight: '/icons/white/two-hearts.png'
        },
        {
          title: 'The Spy',
          description: 'Social deduction game where players must discover who is the spy among them. Includes over 100 scenarios.',
          iconDark: '/icons/dark/spy-dark.png',
          iconLight: '/icons/white/spy.png'
        },
        {
          title: 'Musical Chairs',
          description: 'Digital version of the classic game, with automatic elimination system and voice channel integration.',
          iconDark: '/icons/dark/swivel-chair-dark.png',
          iconLight: '/icons/white/swivel-chair.png'
        },
        {
          title: 'Private Call',
          description: 'Private call system with access control, moderation, and exclusive features for private conversations.',
          iconDark: '/icons/dark/CallPv-dark.png',
          iconLight: '/icons/white/callpv.png'
        },
        {
          title: 'VK',
          description: 'System that removes call members through votes cast by the call participants themselves.',
          iconDark: '/icons/dark/vk-dark.png',
          iconLight: '/icons/white/vk.png'
        }
      ],
      promotionalText: 'Take advantage of our exclusive features, such as **Temproles**, **Triggers**, and much more. Don\'t miss this opportunity! We have amazing deals and affordable prices. **Upgrade your community now!** Contact us and get your quote.'
    },
    contact: {
      title: 'Get in Touch',
      description: "Let's turn your idea into reality! Get in touch to discuss your project."
    },
    footer: {
      rights: 'All rights reserved'
    }
    ,
    skills: {
      title: 'Skills',
      languages: [
        { name: 'JavaScript', iconDark: '/icons/Languages/dark/javascript-dark.png', iconLight: '/icons/Languages/white/javascript.png' },
        { name: 'TypeScript', iconDark: '/icons/Languages/dark/typescript-dark.png', iconLight: '/icons/Languages/white/typescript.png' },
        { name: 'Python', iconDark: '/icons/Languages/dark/python-dark.png', iconLight: '/icons/Languages/white/python.png' }
      ],
      databases: [
        { name: 'MongoDB', iconDark: '/icons/Databases/dark/MongoDB-dark.png', iconLight: '/icons/Databases/white/MongoDB-white.png' },
        { name: 'MySQL', iconDark: '/icons/Databases/dark/MySQL-dark.png', iconLight: '/icons/Databases/white/MySQL-white.png' },
        { name: 'SQLite', iconDark: '/icons/Databases/dark/Sqlite-dark.png', iconLight: '/icons/Databases/white/Sqlite-white.png' }
      ]
    }
  }
};

export type { Translation };
export default translations;
