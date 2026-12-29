import type { Locale } from '../i18n';

export interface Role {
  company: string;
  title: string;
  period: string;
  earlier?: boolean;
  highlights: string[];
}

export const experience: Record<Locale, Role[]> = {
  en: [
    {
      company: 'NEORIS',
      title: 'Senior Non-SAP Developer',
      period: 'Jun. 2018 – Present',
      highlights: [
        'Develop and modernize a financial document management solution for a financial institution using Blazor 10, .NET 10, Clean Architecture, MediatR, EF Core and ADO.NET.',
        'Integrate authentication and authorization using Keycloak, OpenID Connect and JWT, as well as enterprise messaging with IBM MQ.',
        'Adopt AI tools, agents and skills to support development, technical analysis and documentation.',
        'Develop inventory solutions using Angular, .NET microservices and Azure; enterprise applications using ASP.NET MVC, AngularJS, Oracle and SignalR.',
        'Led application and database server migrations.',
      ],
    },
    {
      company: 'Independent Consulting',
      title: 'Full Stack Developer',
      period: 'Jun. 2008 – Present',
      highlights: [
        'Design, develop and maintain a transportation management system covering trips, settlements and electronic invoicing (CFDI and Carta Porte).',
        'Modernize Silverlight and SQL Server applications using Aurelia, ASP.NET Core, EF Core and PostgreSQL; automate deployments with GitHub Actions and IIS.',
      ],
    },
    {
      company: 'SALUD DIGNA S.A.P.',
      title: 'Project Lead',
      period: 'Feb. 2017 – Jun. 2018',
      earlier: true,
      highlights: [
        'Led the creation of a point-of-sale system using ASP.NET Core, Aurelia, C#, EF Core, service-oriented architecture and microservices, coordinating a team of 16.',
      ],
    },
    {
      company: 'PRIMUS LABS',
      title: 'Software Architect',
      period: 'Jan. 2016 – Feb. 2017',
      earlier: true,
      highlights: [
        'Researched and evaluated technologies, frameworks and methodologies for adoption in enterprise software components.',
      ],
    },
    {
      company: 'SUKARNE',
      title: 'Head of Development',
      period: 'Mar. 2014 – Dec. 2015',
      earlier: true,
      highlights: [
        'Managed SAP and non-SAP projects, internal teams and external vendors; integrated legacy systems with SAP through services and oversaw C# and Java applications.',
      ],
    },
    {
      company: 'WRP',
      title: 'Software Developer',
      period: 'Sep. 2013 – Mar. 2014',
      earlier: true,
      highlights: [
        'Developed the billing module of a municipal water utility management platform.',
      ],
    },
    {
      company: 'HOMEX',
      title: 'Head of Software Architecture',
      period: 'Jan. 2013 – Sep. 2013',
      earlier: true,
      highlights: [
        'Coordinated the architecture team, improved existing systems and provided technical training to support adoption of new solutions.',
      ],
    },
    {
      company: 'HOMEX',
      title: 'Technical Improvement Lead',
      period: 'Jan. 2012 – Dec. 2012',
      earlier: true,
      highlights: [
        "Created and managed tools supporting audits related to the organization's CMMI Level 3 certification.",
      ],
    },
    {
      company: 'HOMEX',
      title: 'Software Architect',
      period: 'Feb. 2008 – Dec. 2011',
      earlier: true,
      highlights: [
        'Evaluated technologies and methodologies; developed internal tools to streamline software engineering processes.',
      ],
    },
    {
      company: 'INTEGRA-LAB',
      title: 'Windows Forms Developer',
      period: 'Apr. 2004 – Jan. 2008',
      earlier: true,
      highlights: [
        'Migrated Clipper applications to Visual Basic .NET, ADO.NET and SQL Server; coordinated development teams.',
      ],
    },
  ],
  es: [
    {
      company: 'NEORIS',
      title: 'Desarrollador Sr. Non SAP',
      period: 'Jun. 2018 – Actualidad',
      highlights: [
        'Desarrollo y modernización de una solución de manejo de documentos financieros de una institución financiera con Blazor 10, .NET 10, Clean Architecture, MediatR, EF Core y ADO.NET.',
        'Integración de autenticación y autorización mediante Keycloak, OpenID Connect y JWT, así como mensajería empresarial con IBM MQ.',
        'Adopción de herramientas de IA, agentes y skills para apoyar actividades de desarrollo, análisis técnico y documentación.',
        'Desarrollo de soluciones de inventario con Angular, microservicios .NET y Azure; aplicaciones empresariales con ASP.NET MVC, AngularJS, Oracle y SignalR.',
        'Liderazgo técnico de migraciones de servidores aplicativos y bases de datos.',
      ],
    },
    {
      company: 'Consultoría independiente',
      title: 'Desarrollador Full Stack',
      period: 'Jun. 2008 – Actualidad',
      highlights: [
        'Diseño, desarrollo y mantenimiento de un sistema de gestión de transporte, viajes, liquidaciones y facturación electrónica (CFDI y Carta Porte).',
        'Modernización de Silverlight y SQL Server hacia Aurelia, ASP.NET Core, EF Core y PostgreSQL; automatización de despliegues con GitHub Actions e IIS.',
      ],
    },
    {
      company: 'SALUD DIGNA S.A.P.',
      title: 'Encargado de proyecto',
      period: 'Feb. 2017 – Jun. 2018',
      earlier: true,
      highlights: [
        'Responsable de la creación de un sistema de punto de venta con ASP.NET Core, Aurelia, C#, EF Core y arquitectura orientada a servicios y microservicios, coordinando un equipo de 16 personas.',
      ],
    },
    {
      company: 'PRIMUS LABS',
      title: 'Arquitecto de Software',
      period: 'Ene. 2016 – Feb. 2017',
      earlier: true,
      highlights: [
        'Investigación y evaluación de tecnologías, frameworks y metodologías para su adopción en componentes de software empresarial.',
      ],
    },
    {
      company: 'SUKARNE',
      title: 'Jefe de Desarrollo',
      period: 'Mar. 2014 – Dic. 2015',
      earlier: true,
      highlights: [
        'Gestión de proyectos SAP y no SAP, equipos internos y proveedores externos; integración de sistemas legados con SAP mediante servicios y supervisión de aplicaciones C# y Java.',
      ],
    },
    {
      company: 'WRP',
      title: 'Desarrollador de Software',
      period: 'Sep. 2013 – Mar. 2014',
      earlier: true,
      highlights: [
        'Desarrollo del módulo de facturación de una plataforma de administración de servicios municipales de agua potable.',
      ],
    },
    {
      company: 'HOMEX',
      title: 'Jefe de Arquitectura de Software',
      period: 'Ene. 2013 – Sep. 2013',
      earlier: true,
      highlights: [
        'Coordinación del equipo de arquitectura, mejora de sistemas existentes y capacitación técnica para la adopción de nuevas soluciones.',
      ],
    },
    {
      company: 'HOMEX',
      title: 'Líder de Mejora Técnica',
      period: 'Ene. 2012 – Dic. 2012',
      earlier: true,
      highlights: [
        'Creación y administración de herramientas de apoyo a auditorías relacionadas con la certificación organizacional CMMI nivel 3.',
      ],
    },
    {
      company: 'HOMEX',
      title: 'Arquitecto de Software',
      period: 'Feb. 2008 – Dic. 2011',
      earlier: true,
      highlights: [
        'Evaluación de tecnologías y metodologías; desarrollo de herramientas internas para agilizar procesos de ingeniería de software.',
      ],
    },
    {
      company: 'INTEGRA-LAB',
      title: 'Desarrollador Windows Forms',
      period: 'Abr. 2004 – Ene. 2008',
      earlier: true,
      highlights: [
        'Migración de aplicaciones Clipper a Visual Basic .NET, ADO.NET y SQL Server; coordinación de equipos de desarrollo.',
      ],
    },
  ],
};
