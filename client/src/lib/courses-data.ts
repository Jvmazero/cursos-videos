export interface Lesson {
  id: string;
  title: string;
  description: string;
  duration: number; // em minutos
  videoUrl: string;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  image: string;
  price: number;
  lessons: Lesson[];
  rating: number;
  students: number;
}

export const coursesData: Course[] = [
  {
    id: '1',
    title: 'Fundamentos de Web Design',
    description: 'Aprenda os princípios essenciais de design web moderno, tipografia, cores e layouts responsivos.',
    instructor: 'Marina Silva',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663435692589/WuidKX9RKqRr2qQmk4RbqJ/course-card-bg-jKuSPF2dVMkjQJ9rGLCsJF.webp',
    price: 199.90,
    rating: 4.8,
    students: 1250,
    lessons: [
      {
        id: '1-1',
        title: 'Introdução ao Design Web',
        description: 'Conceitos básicos e história do design web',
        duration: 15,
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
      },
      {
        id: '1-2',
        title: 'Tipografia e Hierarquia Visual',
        description: 'Como escolher fontes e criar hierarquia visual',
        duration: 22,
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
      },
      {
        id: '1-3',
        title: 'Paletas de Cores Profissionais',
        description: 'Criando paletas de cores harmônicas e acessíveis',
        duration: 18,
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
      },
      {
        id: '1-4',
        title: 'Layouts Responsivos',
        description: 'Design mobile-first e layouts flexíveis',
        duration: 25,
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
      }
    ]
  },
  {
    id: '2',
    title: 'React Avançado',
    description: 'Domine React com hooks, context API, performance optimization e padrões avançados.',
    instructor: 'Carlos Mendes',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663435692589/WuidKX9RKqRr2qQmk4RbqJ/course-card-bg-9NiRBJQhT6s27SWzPAKppg.webp',
    price: 249.90,
    rating: 4.9,
    students: 2100,
    lessons: [
      {
        id: '2-1',
        title: 'Hooks Avançados',
        description: 'useReducer, useContext, custom hooks',
        duration: 30,
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
      },
      {
        id: '2-2',
        title: 'Performance Optimization',
        description: 'Memoization, code splitting e lazy loading',
        duration: 28,
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
      },
      {
        id: '2-3',
        title: 'State Management',
        description: 'Redux, Zustand e outras soluções',
        duration: 35,
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
      },
      {
        id: '2-4',
        title: 'Testing em React',
        description: 'Jest, React Testing Library e E2E tests',
        duration: 32,
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
      },
      {
        id: '2-5',
        title: 'Projeto Final',
        description: 'Construindo uma aplicação completa',
        duration: 45,
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
      }
    ]
  },
  {
    id: '3',
    title: 'UI/UX Design Masterclass',
    description: 'Aprenda a criar interfaces incríveis com foco em experiência do usuário.',
    instructor: 'Ana Costa',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663435692589/WuidKX9RKqRr2qQmk4RbqJ/video-player-bg-iViBgEGAkSzBNdd4w3LfEW.webp',
    price: 279.90,
    rating: 4.7,
    students: 890,
    lessons: [
      {
        id: '3-1',
        title: 'Pesquisa e Análise de Usuários',
        description: 'Entendendo seu público-alvo',
        duration: 20,
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
      },
      {
        id: '3-2',
        title: 'Wireframing e Prototipagem',
        description: 'Ferramentas e técnicas de prototipagem',
        duration: 26,
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
      },
      {
        id: '3-3',
        title: 'Design Systems',
        description: 'Criando componentes reutilizáveis',
        duration: 28,
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
      }
    ]
  },
  {
    id: '4',
    title: 'JavaScript Moderno ES6+',
    description: 'Domine as features modernas do JavaScript e escreva código mais limpo e eficiente.',
    instructor: 'Pedro Oliveira',
    image: 'https://d2xsxph8kpxj0f.cloudfront.net/310519663435692589/WuidKX9RKqRr2qQmk4RbqJ/chat-background-4558wHRwVPCYSCxMJdhaWZ.webp',
    price: 179.90,
    rating: 4.6,
    students: 3200,
    lessons: [
      {
        id: '4-1',
        title: 'Arrow Functions e Destructuring',
        description: 'Sintaxe moderna do JavaScript',
        duration: 18,
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
      },
      {
        id: '4-2',
        title: 'Promises e Async/Await',
        description: 'Programação assíncrona',
        duration: 24,
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
      },
      {
        id: '4-3',
        title: 'Módulos e Imports',
        description: 'Organizando seu código',
        duration: 16,
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
      },
      {
        id: '4-4',
        title: 'Functional Programming',
        description: 'Map, filter, reduce e composição',
        duration: 22,
        videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ'
      }
    ]
  }
];
