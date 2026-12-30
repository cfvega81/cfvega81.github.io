import type { Locale } from '../i18n';

export interface SiteContent {
  name: string;
  shortName: string;
  role: string;
  discipline: string;
  intro: string;
  summary: string;
  location: string;
  email: string;
  cvUrl: string;
  strengths: string[];
  homeTech: string[];
  skillGroups: { label: string; items: string }[];
  education: { institution: string; period: string; detail: string }[];
  additionalSkills: string;
  additionalTech: string;
  socials: { label: string; href: string }[];
}

export const site: Record<Locale, SiteContent> = {
  en: {
    name: 'César Fernando Vega Vázquez',
    shortName: 'César Vega',
    role: 'Senior Software Engineer | Software Architect | .NET Specialist',
    discipline: 'Software Engineering',
    intro:
      'Senior software engineer with over 20 years of experience in enterprise software development, software architecture, systems integration and legacy modernization.',
    summary:
      'Senior software engineer with over 20 years of experience in enterprise software development, software architecture and technical leadership. Specializing in the .NET ecosystem, full-stack applications, systems integration and legacy modernization. Experience across financial services, transportation, healthcare and service industries, including leadership of teams of up to 20 people. Focused on hands-on engineering, quality deliverables and alignment with business objectives. Progressively adopting AI in software engineering.',
    location: 'Culiacán, Sinaloa, Mexico',
    email: 'cfernando.vega@gmail.com',
    cvUrl: '/cv/CV_Cesar_Vega_Diseno_Profesional_EN.pdf',
    strengths: [
      'Over 20 years of experience',
      'Software architecture and .NET ecosystem',
      'Technical leadership',
      'Legacy modernization',
      'Enterprise integration',
      'Complex problem-solving',
      'AI-assisted development',
    ],
    homeTech: [
      '.NET',
      'C#',
      'VB',
      'Blazor',
      'ASP.NET MVC',
      'AngularJS',
      'Next.js',
      'Angular',
      'Aurelia.IO',
      'SQL Server',
      'Oracle',
      'PostgreSQL',
      'Azure',
      'GitHub Actions',
      'AI Engineering',
    ],
    skillGroups: [
      {
        label: 'Backend and architecture',
        items:
          'C#, .NET Framework, .NET Core / .NET 6-10, ASP.NET Core, Web API, Clean Architecture, MediatR, CQRS, Unit of Work, microservices, REST, SOAP, SignalR.',
      },
      {
        label: 'Frontend',
        items:
          'Blazor 10, Angular, AngularJS, Aurelia, JavaScript, HTML, CSS, Bootstrap; familiarity with React and Next.js.',
      },
      {
        label: 'Data and integration',
        items:
          'SQL Server, PostgreSQL, Oracle, EF Core, EF 6, ADO.NET, T-SQL, PL/SQL, PL/pgSQL, IBM MQ, Keycloak, OAuth 2.0, OpenID Connect, JWT.',
      },
      {
        label: 'DevOps and infrastructure',
        items:
          'Git, GitHub Actions, IIS, Azure, deployment automation and server migration.',
      },
      {
        label: 'Applied AI',
        items:
          'AI-assisted development, prompt engineering, agents and skills; exploration of MCP, RAG and agentic workflows.',
      },
    ],
    education: [
      {
        institution: 'Instituto Tecnológico de Culiacán',
        period: '1999 – 2004',
        detail: 'Undergraduate studies in Computer Science (degree not completed).',
      },
      {
        institution: 'CBTis No. 224',
        period: '1996 – 1999',
        detail: 'Technical Programming Certificate.',
      },
    ],
    additionalSkills:
      'Technical leadership, complex problem analysis and resolution, client communication, knowledge transfer, training, technical documentation and continuous learning.',
    additionalTech:
      'VB.NET, WPF, XAML, Windows Forms, Silverlight, WCF, ASP.NET Web Forms and Node.js.',
    socials: [
      { label: 'GitHub', href: 'https://github.com/cfvega81' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/cfvega81/' },
    ],
  },
  es: {
    name: 'César Fernando Vega Vázquez',
    shortName: 'César Vega',
    role: 'Senior Software Engineer | Software Architect | .NET Specialist',
    discipline: 'Ingeniería de Software',
    intro:
      'Ingeniero de software senior con más de 20 años de experiencia en desarrollo de soluciones empresariales, arquitectura de software, integración de sistemas y modernización de plataformas legadas.',
    summary:
      'Ingeniero de software senior con más de 20 años de trayectoria en desarrollo de soluciones empresariales, arquitectura de software y liderazgo técnico. Especializado en el ecosistema .NET, aplicaciones full stack, integración de sistemas y modernización de plataformas legadas. Experiencia en sectores financiero, transporte, salud y servicios, así como en coordinación de equipos de hasta 20 personas. Orientado a la ejecución técnica, la calidad de los entregables y la alineación de soluciones con objetivos de negocio. Adopción progresiva de IA aplicada a la ingeniería de software.',
    location: 'Culiacán, Sinaloa, México',
    email: 'cfernando.vega@gmail.com',
    cvUrl: '/cv/CV_Cesar_Vega_Diseno_Profesional_ES.pdf',
    strengths: [
      'Más de 20 años de experiencia',
      'Arquitectura de software y ecosistema .NET',
      'Liderazgo técnico',
      'Modernización de sistemas legados',
      'Integración de sistemas empresariales',
      'Resolución de problemas complejos',
      'Desarrollo asistido por IA',
    ],
    homeTech: [
      '.NET',
      'C#',
      'VB',
      'Blazor',
      'ASP.NET MVC',
      'AngularJS',
      'Next.js',
      'Angular',
      'Aurelia.IO',
      'SQL Server',
      'Oracle',
      'PostgreSQL',
      'Azure',
      'GitHub Actions',
      'AI Engineering',
    ],
    skillGroups: [
      {
        label: 'Backend y arquitectura',
        items:
          'C#, .NET Framework, .NET Core / .NET 6-10, ASP.NET Core, Web API, Clean Architecture, MediatR, CQRS, Unit of Work, microservicios, REST, SOAP, SignalR.',
      },
      {
        label: 'Frontend',
        items:
          'Blazor 10, Angular, AngularJS, Aurelia, JavaScript, HTML, CSS, Bootstrap; conocimientos de React y Next.js.',
      },
      {
        label: 'Datos e integración',
        items:
          'SQL Server, PostgreSQL, Oracle, EF Core, EF 6, ADO.NET, T-SQL, PL/SQL, PL/pgSQL, IBM MQ, Keycloak, OAuth 2.0, OpenID Connect, JWT.',
      },
      {
        label: 'DevOps e infraestructura',
        items:
          'Git, GitHub Actions, IIS, Azure, automatización de despliegues y migración de servidores.',
      },
      {
        label: 'IA aplicada',
        items:
          'Desarrollo asistido por IA, diseño de prompts, agentes y skills; exploración de MCP, RAG y flujos agénticos.',
      },
    ],
    education: [
      {
        institution: 'Instituto Tecnológico de Culiacán',
        period: '1999 – 2004',
        detail: 'Estudios de Licenciatura en Informática (no concluidos).',
      },
      {
        institution: 'CBTis No. 224',
        period: '1996 – 1999',
        detail: 'Certificado de especialidad como técnico programador.',
      },
    ],
    additionalSkills:
      'Liderazgo técnico, análisis y resolución de problemas complejos, comunicación con clientes, transferencia de conocimiento, capacitación, documentación técnica y aprendizaje continuo.',
    additionalTech:
      'VB.NET, WPF, XAML, Windows Forms, Silverlight, WCF, ASP.NET Web Forms y Node.js.',
    socials: [
      { label: 'GitHub', href: 'https://github.com/cfvega81' },
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/cfvega81/' },
    ],
  },
};
