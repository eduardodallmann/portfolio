import type { Profile } from '@portfolio/contracts'

export const profile: Profile = {
  name: 'Eduardo Dallmann',
  role: 'Desenvolvedor Fullstack',
  introduction: 'Construo interfaces e aplicações web que unem design, performance e uma boa experiência de uso.',
  about: [
    'Sou Eduardo, desenvolvedor fullstack. Gosto de transformar problemas complexos em interfaces simples, daquelas que fazem sentido no primeiro clique.',
    'Trabalho entre o frontend e o backend, conectando boas ideias a produtos que as pessoas gostam de usar.'
  ],
  technologies: [
    'React',
    'Next.js',
    'TypeScript',
    'Node.js',
    'Angular',
    'JavaScript',
    'HTML5',
    'CSS',
    'Vite'
  ],
  contact: {
    location: 'Curitiba, Paraná, Brasil',
    email: 'eduardodallmann@gmail.com',
    phone: '+55 (47) 98866-8098',
    whatsapp: 'https://wa.me/5547988668098',
    linkedin: 'https://www.linkedin.com/in/eduardodallmann',
    github: 'https://github.com/eduardodallmann'
  },
  education: [
    {
      degree: 'MBA em Desenvolvimento Front-end',
      institution: 'XP Educação (IGTI)',
      start: '2022-02',
      end: '2023-10'
    },
    {
      degree: 'Bacharelado em Sistemas de Informação',
      start: '2018-02',
      end: '2022-02'
    }
  ],
  experience: [
    {
      company: 'SysMap Solutions',
      assignment: 'Alocação na Natura &Co',
      roles: [
        {
          title: 'Senior Frontend Developer',
          start: '2024-02',
          end: null,
          details: [
            'Desenvolvo e evoluo uma solução global de cadastro, adaptando fluxos e regras de negócio às necessidades de diferentes países e regulamentações locais.',
            'Atuo como principal referência de front-end na criação de aplicações internas, participando de decisões de arquitetura e da definição de padrões técnicos.',
            'Desenvolvo e mantenho aplicações com React, Next.js, JavaScript e TypeScript, incluindo soluções com Server-Side Rendering.',
            'Modernizo aplicações legadas, atuando na estabilidade, performance, qualidade de código e evolução sustentável dos sistemas.',
            'Colaboro com equipes multidisciplinares para transformar requisitos técnicos e de negócio em soluções escaláveis.',
            'Realizo code reviews, apoio outros desenvolvedores e contribuo para a disseminação de boas práticas de engenharia.'
          ]
        },
        {
          title: 'Tech Lead Frontend',
          start: '2023-04',
          end: '2024-02',
          details: [
            'Liderei tecnicamente uma equipe de desenvolvedores front-end, conciliando liderança, mentoria e participação ativa na implementação.',
            'Coordenei a implementação de uma nova experiência global de cadastro da Natura, alinhando decisões técnicas, prazos e objetivos de negócio.',
            'Defini e acompanhei padrões de arquitetura, qualidade, escalabilidade e revisão de código.',
            'Adotei Server-Side Rendering para melhorar o carregamento e reduzir o bundle da aplicação, favorecendo usuários em regiões com conectividade móvel limitada.',
            'Apoiei o desenvolvimento técnico da equipe e a resolução de problemas complexos durante as entregas.'
          ]
        },
        {
          title: 'Senior Frontend Developer',
          start: '2022-07',
          end: '2023-04',
          details: [
            'Desenvolvi e modernizei aplicações React e TypeScript em uma arquitetura de microfrontends baseada em single-spa.',
            'Atuei na manutenção e evolução de sistemas legados, implementando melhorias de performance, experiência do usuário, modularidade e qualidade de código.',
            'Criei ferramentas de linha de comando para simplificar a inicialização e a execução local dos projetos, melhorando a Developer Experience.',
            'Produzi documentação técnica, incluindo um guia de configuração dos projetos com WSL, reduzindo barreiras para novos desenvolvedores.',
            'Realizei code reviews, defini padrões técnicos e ofereci mentoria a profissionais menos experientes.'
          ]
        }
      ],
      portfolio: {
        title: 'Senior Frontend Developer e Tech Lead Frontend',
        summary: 'Na Natura &Co, desenvolvi microfrontends e liderei a implementação do cadastro global. Hoje evoluo a solução para diferentes países e oriento decisões de arquitetura de front-end.',
        stack: [
          'React',
          'Next.js',
          'TypeScript'
        ]
      }
    },
    {
      company: 'Ambev Tech',
      roles: [
        {
          title: 'Senior Frontend Developer',
          start: '2020-12',
          end: '2022-07',
          details: [
            'Participei da migração de um sistema ERP para a web, contribuindo para a análise técnica e a implementação das interfaces.',
            'Desenvolvi e mantive aplicações com React.js, TypeScript, JavaScript, HTML e CSS.',
            'Criei testes unitários com Jest para aumentar a confiabilidade das entregas de front-end.',
            'Mantive uma arquitetura de microfrontends utilizando JavaScript, Web Components e Shadow DOM.',
            'Configurei repositórios, pipelines de CI/CD e deploys no Azure DevOps, além de automatizar a publicação de pacotes npm no Azure Artifacts.',
            'Compartilhei conhecimento por meio de apresentações técnicas e apoiei a integração e o desenvolvimento de novos profissionais.'
          ]
        }
      ],
      portfolio: {
        title: 'Senior Frontend Developer',
        summary: 'Participei da migração de um ERP para a web. Desenvolvi microfrontends, escrevi testes com Jest e automatizei a publicação de pacotes no Azure DevOps.',
        stack: [
          'React',
          'Web Components',
          'Azure DevOps'
        ]
      }
    },
    {
      company: 'Senior Sistemas',
      roles: [
        {
          title: 'Frontend Developer',
          start: '2019-04',
          end: '2020-12',
          details: [
            'Participei da migração de um sistema ERP para a web, colaborando na prototipação de telas e na definição técnica das soluções de front-end.',
            'Desenvolvi e mantive interfaces com Angular, TypeScript, JavaScript, HTML e CSS.',
            'Desenvolvi e mantive APIs REST com Java.',
            'Implementei testes de front-end com Karma e Jasmine e testes de back-end com JUnit e Mockito.',
            'Realizei mentoria e treinamento de novos profissionais da equipe.'
          ]
        }
      ],
      portfolio: {
        title: 'Frontend Developer',
        summary: 'Participei da prototipação e migração de um ERP para a web, com interfaces em Angular, APIs REST em Java e testes de front-end e back-end.',
        stack: [
          'Angular',
          'Java',
          'TypeScript'
        ]
      }
    },
    {
      company: 'EasyQasa',
      roles: [
        {
          title: 'Desenvolvedor Full Stack',
          start: '2018-08',
          end: '2019-02',
          details: [
            'Desenvolvi, testei e mantive aplicações web com PHP, Symfony, Laravel, AngularJS e Vue.js.',
            'Implementei novas funcionalidades e adaptei sistemas existentes às necessidades dos usuários e do negócio.'
          ]
        }
      ]
    },
    {
      company: 'Nativa Sistemas',
      roles: [
        {
          title: 'Programador Web',
          start: '2018-06',
          end: '2018-08',
          details: [
            'Desenvolvi e mantive aplicações web com ASP, PHP e MySQL, implementando páginas dinâmicas, integrações com bancos de dados e atualizações em sistemas existentes.'
          ]
        }
      ]
    },
    {
      company: '@Tech Informática',
      roles: [
        {
          title: 'Instrutor de Tecnologia e Desenvolvedor de Software',
          start: '2007-02',
          end: '2018-08',
          details: [
            'Lecionei programação e fundamentos de tecnologia e produzi materiais didáticos para diferentes cursos.',
            'Desenvolvi sistemas internos utilizando tecnologias web e bancos de dados para apoiar as operações da escola.',
            'Administrei infraestrutura com servidores Windows, SQL Server, Oracle, ASP e PHP.',
            'Desenvolvi competências de comunicação, mentoria e tradução de conceitos técnicos complexos em orientações claras.'
          ]
        }
      ]
    }
  ],
  resume: {
    headline: 'Senior Fullstack Developer | React, Next.js, Node e TypeScript',
    summary: [
      'Desenvolvedor Sênior com mais de 8 anos de experiência na construção, modernização e evolução de aplicações web de grande porte. Especialista no ecossistema JavaScript e TypeScript, com atuação em React, Next.js, arquitetura de microfrontends, Server-Side Rendering (SSR), testes automatizados e desenvolvimento de bibliotecas e ferramentas para front-end.',
      'Experiência no desenvolvimento e na expansão de uma solução global de cadastro para a Natura &Co, adaptada a diferentes países e regulamentações locais. Atuação anterior como Tech Lead Frontend, liderando desenvolvedores sem se afastar da implementação, das decisões de arquitetura, das revisões de código e da melhoria de performance.',
      'Vivência na modernização de sistemas ERP, desenvolvimento de aplicações internas, manutenção de sistemas legados, criação de ferramentas para Developer Experience, automação de processos e implementação de pipelines de CI/CD.'
    ],
    skills: [
      {
        label: 'Front-end',
        items: [
          'React.js',
          'Next.js',
          'TypeScript',
          'JavaScript',
          'Angular',
          'HTML5',
          'CSS',
          'Vite'
        ]
      },
      {
        label: 'Arquitetura',
        items: [
          'Microfrontends',
          'Server-Side Rendering (SSR)',
          'Web Components',
          'Shadow DOM'
        ]
      },
      {
        label: 'Componentes e documentação',
        items: [
          'Storybook'
        ]
      },
      {
        label: 'Back-end e dados',
        items: [
          'Node.js',
          'Java',
          'APIs REST',
          'MongoDB',
          'SQL'
        ]
      },
      {
        label: 'Testes',
        items: [
          'Jest',
          'Jasmine',
          'Karma',
          'JUnit',
          'Mockito'
        ]
      },
      {
        label: 'DevOps e ferramentas',
        items: [
          'Git',
          'CI/CD',
          'Azure DevOps',
          'Azure Artifacts',
          'npm'
        ]
      },
      {
        label: 'Liderança',
        items: [
          'Liderança técnica',
          'mentoria',
          'code review',
          'definição de padrões e documentação técnica'
        ]
      }
    ],
    languages: [
      {
        name: 'Português',
        level: 'nativo'
      },
      {
        name: 'Inglês',
        level: 'elementar/técnico'
      }
    ]
  }
}
