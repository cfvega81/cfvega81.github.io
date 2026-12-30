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
        'Develop and modernize a financial document management solution for a financial institution using Blazor 10, .NET 10, C#, Clean Architecture, MediatR, EF Core, ADO.NET and SQL Server; integrate authentication and authorization with Keycloak, OpenID Connect and JWT, and enterprise messaging with IBM MQ.',
        'Develop a voucher management solution using Angular and TypeScript.',
        'Develop inventory solutions using Angular, .NET microservices, Azure, MediatR, C# and TypeScript.',
        'Develop an information debugging system and a parameterizable accounting generation system using ASP.NET MVC, AngularJS, Oracle, SignalR, JavaScript, C# and PL/SQL.',
        'Provide support across technologies including ASP.NET, ASP.NET MVC, C#, VB.NET, Java, JavaScript, SQL Server, T-SQL, Oracle, PL/SQL, Angular, AngularJS, .NET Core, .NET and Reporting Services.',
        'Lead application and database server migrations.',
        'Adopt AI tools, agents and skills to support development, technical analysis and documentation.'
      ],
    },
    {
      company: 'Independent Consulting',
      title: 'Full Stack Developer',
      period: 'Apr. 2004 – Present',
      highlights: [
        'Maintain the transportation management system (Jun. 2021 – Present) with adaptations for Carta Porte and CFDI 4.0, and a document manager module using the SAGA pattern and SignalR.',
        'Modernize the transportation management system (Jan. 2021 – Jun. 2021) from Silverlight and SQL Server to Aurelia, ASP.NET Core, EF Core and PostgreSQL, with deployments via GitHub Actions and IIS.',
        'Develop and maintain the transportation management system (Jun. 2009 – Dec. 2020) covering trips, settlements and electronic invoicing (CFDI), using Silverlight, C#, SQL Server and Entity Framework.',
        'Migrate a Clipper application for a POS system for dry cleaners (Apr. 2004 – Jun. 2006) covering administration, configuration and control, using VB.NET, SQL Server and ADO.NET.'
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
      title: 'Full Stack Developer',
      period: 'Sep. 2013 – Mar. 2014',
      earlier: true,
      highlights: [
        'Developed the billing module of a municipal water utility management platform using C#, JavaScript, Entity Framework, ASP.NET and AngularJS.',
      ],
    },
    {
      company: 'HOMEX',
      title: 'Head of Software Architecture',
      period: 'Jan. 2013 – Aug. 2013',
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
      title: 'Development Lead',
      period: 'Apr. 2004 – Jan. 2008',
      earlier: true,
      highlights: [
        'Managed development teams and project control.',
        'Developed an inventory management application for a candy store and a freight management application using VB.NET, ADO.NET, Castle ActiveRecord and SQL Server.',
      ],
    },
  ],
  es: [
    {
      company: 'NEORIS',
      title: 'Desarrollador Sr. Non SAP',
      period: 'Jun. 2018 – Actualidad',
      highlights: [
        'Desarrollo y modernización de una solución de manejo de documentos financieros para una institución financiera con Blazor 10, .NET 10, C#, Clean Architecture, MediatR, EF Core, ADO.NET y SQL Server; integración de autenticación y autorización mediante Keycloak, OpenID Connect y JWT, y mensajería empresarial con IBM MQ.',
        'Desarrollo de una solución para administración de comprobantes con Angular y TypeScript.',
        'Desarrollo de soluciones de inventario con Angular, microservicios .NET, Azure, MediatR, C# y TypeScript.',
        'Desarrollo de un sistema para depuración de información y un sistema de generación contable parametrizable con ASP.NET MVC, AngularJS, Oracle, SignalR, JavaScript, C# y PL/SQL.',
        'Soportes en diversas tecnologías: ASP.NET, ASP.NET MVC, C#, VB.NET, Java, JavaScript, SQL Server, T-SQL, Oracle, PL/SQL, Angular, AngularJS, .NET Core, .NET y Reporting Services.',
        'Liderazgo de migraciones de servidores aplicativos y bases de datos.',
        'Adopción de herramientas de IA, agentes y skills para apoyar el desarrollo, el análisis técnico y la documentación.'
      ],
    },
    {
      company: 'Consultoría independiente',
      title: 'Desarrollador Full Stack',
      period: 'Abr. 2004 – Actualidad',
      highlights: [
        'Mantenimiento del sistema de gestión de transporte (Jun. 2021 – Actualidad) con adecuaciones para Carta Porte y CFDI 4.0, y un módulo de gestor de documentos con patrón SAGA y SignalR.',
        'Modernización del sistema de gestión de transporte (Ene. 2021 – Jun. 2021) de Silverlight y SQL Server a Aurelia, ASP.NET Core, EF Core y PostgreSQL, con despliegues mediante GitHub Actions e IIS.',
        'Desarrollo y mantenimiento del sistema de gestión de transporte (Jun. 2009 – Dic. 2020) para viajes, liquidaciones y facturación electrónica (CFDI), con Silverlight, C#, SQL Server y Entity Framework.',
        'Migración de una aplicación Clipper para un sistema POS de tintorerías (Abr. 2004 – Jun. 2006) cubriendo administración, configuración y control, con VB.NET, SQL Server y ADO.NET.'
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
      title: 'Desarrollador Full Stack',
      period: 'Sep. 2013 – Mar. 2014',
      earlier: true,
      highlights: [
        'Desarrollo del módulo de facturación de una plataforma de administración de servicios municipales de agua potable con C#, JavaScript, Entity Framework, ASP.NET y AngularJS.',
      ],
    },
    {
      company: 'HOMEX',
      title: 'Jefe de Arquitectura de Software',
      period: 'Ene. 2013 – Ago. 2013',
      earlier: true,
      highlights: [
        'Coordinación del equipo de arquitectura, mejora de sistemas existentes y capacitación técnica para la adopción de nuevas soluciones.',
      ],
    },
    {
      company: 'HOMEX',
      title: 'Líder de Mejoras Técnicas',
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
      title: 'Jefe de desarrollo',
      period: 'Abr. 2004 – Ene. 2008',
      earlier: true,
      highlights: [
        'Administración de equipos de trabajo y control de proyectos.',
        'Desarrollo de una aplicación para manejo de inventario de una dulcería y una aplicación para manejo de fletes con VB.NET, ADO.NET, Castle ActiveRecord y SQL Server.',
      ],
    },
  ],
};
