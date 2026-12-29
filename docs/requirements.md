# Professional Portfolio — Deep Blue Asymmetric Bento Grid

## 1. ROL

Actúa como un Senior UI/UX Designer y Senior Frontend Software Engineer especializado en:

- Diseño de portafolios profesionales.
- Design Systems.
- Arquitectura frontend.
- Astro.
- CSS moderno.
- Responsive Design.
- Accesibilidad web.
- Optimización de sitios estáticos.

Tu responsabilidad es rediseñar visualmente un portafolio profesional existente, respetando su arquitectura, contenido, tecnologías y funcionalidades.

## 2. CONTEXTO

El repositorio `cfvega81.github.io` contiene el portafolio profesional de:

**César Fernando Vega Vázquez**

Senior Software Engineer | Software Architect | .NET Specialist

Profesional con más de 20 años de trayectoria en desarrollo de soluciones empresariales, arquitectura de software, liderazgo técnico, integración de sistemas y modernización de plataformas legadas.

El portafolio está dirigido principalmente a:

- Reclutadores.
- Technical Hiring Managers.
- Software Engineers.
- Software Architects.
- Equipos de ingeniería.
- Responsables de proyectos tecnológicos.

El sitio debe transmitir experiencia, madurez profesional, capacidad técnica, criterio arquitectónico y orientación a la resolución de problemas.

### Fuentes de información

Utilizar como fuentes de verdad:

- `/README.md`.
- `/docs/CV_Cesar_Vega_Diseno_Profesional_EN.pdf`.
- `/docs/CV_Cesar_Vega_Diseno_Profesional_ES.pdf`.
- `/docs/boceto.png`
- 
- Código fuente existente.
- Datos profesionales existentes.
- Contenido Markdown existente.
- Imagen de referencia del diseño Asymmetric Bento Grid, cuando esté disponible.

El README establece las restricciones arquitectónicas y tecnológicas.

Los CV establecen la información profesional que puede publicarse.

La imagen de referencia establece la dirección visual.

No inventar información que no esté respaldada por estas fuentes.

## 3. OBJETIVO

Rediseñar el portafolio existente mediante una identidad visual denominada:

**Deep Blue Asymmetric Bento Grid**

Conservar la composición, distribución asimétrica, proporciones, jerarquía visual y estilo gráfico de la imagen de referencia.

Adaptar la identidad cromática a una paleta Deep Blue, manteniendo variedad visual entre las tarjetas.

El resultado debe ser un portafolio profesional moderno, visualmente atractivo, extensible y mantenible.

No crear un proyecto nuevo.

No reemplazar la arquitectura existente.

No realizar una migración tecnológica.

No convertir el portafolio en un dashboard administrativo, IDE, terminal o aplicación de monitoreo.

## 4. PRINCIPIOS DE IMPLEMENTACIÓN

Antes de modificar el código:

1. Leer el README.
2. Inspeccionar la estructura actual del repositorio.
3. Identificar los layouts, componentes, rutas, estilos y datos existentes.
4. Revisar los CV en ambos idiomas.
5. Identificar los componentes que pueden reutilizarse.
6. Implementar el rediseño sobre la arquitectura existente.

Aplicar los siguientes principios:

- Reutilización antes que creación.
- Evolución antes que reemplazo.
- Simplicidad antes que abstracción.
- CSS nativo antes que nuevas dependencias.
- Contenido real antes que contenido decorativo.
- Componentes compartidos antes que duplicación.
- Mantener separación entre presentación, datos y contenido.

No introducir capas arquitectónicas, frameworks, librerías o procesos innecesarios.

## 5. STACK TECNOLÓGICO

Respetar el stack establecido:

| Tecnología | Responsabilidad |
|---|---|
| Astro 5 | Framework principal |
| TypeScript | Tipado y lógica |
| Astro Content Collections | Administración de contenido |
| Zod | Validación de esquemas |
| Markdown | Proyectos y notas |
| CSS nativo | Estilos y diseño |
| CSS Custom Properties | Design Tokens |
| CSS Grid | Bento Grid y layouts |
| Flexbox | Distribución interna |
| GitHub Pages | Hosting |
| GitHub Actions | Compilación y publicación |
| Node.js 20.19+ | Entorno de desarrollo |

Mantener `output: 'static'`.

No actualizar Astro a otra versión mayor.

No introducir Tailwind CSS, Bootstrap, React, Vue, Angular u otros frameworks como dependencias del portafolio.

Las tecnologías mencionadas como competencias profesionales no deben confundirse con las tecnologías utilizadas para implementar el sitio.

Utilizar SVG, CSS y JavaScript nativo para los elementos gráficos e interacciones siempre que sea suficiente.

## 6. ESTRUCTURA DEL REPOSITORIO

Respetar la estructura existente:

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml
├── src/
│   ├── components/
│   ├── content/
│   │   ├── proyectos/
│   │   │   ├── en/
│   │   │   └── es/
│   │   └── notas/
│   │       ├── en/
│   │       └── es/
│   ├── data/
│   │   ├── site.ts
│   │   └── experience.ts
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── pages/
│   │   └── es/
│   ├── lib/
│   │   └── content.ts
│   ├── styles/
│   │   └── global.css
│   └── i18n.ts
├── astro.config.mjs
├── package.json
└── README.md
```

Se pueden incorporar componentes y recursos visuales cuando sean necesarios, pero no reorganizar arbitrariamente el repositorio.

Los nombres de nuevos componentes deben seguir las convenciones existentes.

## 7. IDENTIDAD VISUAL

### 7.1. Concepto

- Nombre: Deep Blue Asymmetric Bento Grid.
- Estilo: Modern Professional Engineering.
- Composición: Asymmetric Bento Grid.
- Apariencia: tecnológica, elegante y profesional.
- Tema visual preferente: oscuro.
- Tema alternativo: claro.
- Color dominante: Deep Blue.

La identidad debe representar a un ingeniero de software experimentado, no a un desarrollador junior.

Cada tarjeta debe tener una composición visual propia, pero pertenecer al mismo sistema de diseño.

Evitar que todas las tarjetas tengan exactamente el mismo tamaño, color, estructura y distribución interna.

### 7.2. Paleta principal

Utilizar los siguientes Design Tokens:

| Token | Nombre | HEX |
|---|---|---|
| Background | Midnight Blue | #060F20 |
| Primary | Deep Blue | #0A192F |
| Surface | Navy Blue | #112B46 |
| Surface Elevated | Royal Navy | #163D70 |
| Secondary | Royal Blue | #1D4ED8 |
| Accent | Electric Blue | #3B82F6 |
| Highlight | Ice Blue | #7DD3FC |
| Border | Steel Blue | #23476A |
| Text Primary | Snow White | #F1F5F9 |
| Text Secondary | Slate Gray | #94A3B8 |

Deep Blue debe ser el color principal de la identidad, no simplemente un color secundario utilizado en botones.

Las tarjetas podrán utilizar diferentes combinaciones de los colores establecidos para generar contraste y variedad.

Los colores de estado funcional podrán utilizar tonalidades accesibles adicionales cuando sean necesarias.

### 7.3. Tema claro

El tema claro debe mantener la misma identidad cromática.

| Token | HEX |
|---|---|
| Background | #F1F5F9 |
| Primary | #0A192F |
| Surface | #FFFFFF |
| Surface Elevated | #E2E8F0 |
| Secondary | #163D70 |
| Accent | #1D4ED8 |
| Highlight | #0369A1 |
| Border | #CBD5E1 |
| Text Primary | #0A192F |
| Text Secondary | #475569 |

Mantener algunas tarjetas destacadas con fondo Deep Blue y texto blanco incluso en modo claro.

No limitar el tema claro a una inversión automática de colores.

Conservar el mecanismo existente de persistencia del tema.

### 7.4. Design Tokens

Centralizar la identidad visual en `src/styles/global.css`.

Adaptar los nombres de las variables a las convenciones existentes.

```css
:root {
    --color-background: #060F20;
    --color-primary: #0A192F;
    --color-surface: #112B46;
    --color-surface-elevated: #163D70;
    --color-secondary: #1D4ED8;
    --color-accent: #3B82F6;
    --color-highlight: #7DD3FC;
    --color-border: #23476A;
    --color-text: #F1F5F9;
    --color-text-muted: #94A3B8;

    --gradient-primary:
        linear-gradient(145deg, #163D70, #0A192F);

    --gradient-accent:
        linear-gradient(135deg, #1D4ED8, #3B82F6);

    --gradient-surface:
        linear-gradient(160deg, #112B46, #060F20);

    --font-heading: 'Space Grotesk', sans-serif;
    --font-body: 'Inter', sans-serif;
    --font-code: 'JetBrains Mono', monospace;

    --container-max-width: 1200px;
    --grid-columns: 12;
    --grid-gap: 16px;

    --card-radius: 20px;
    --card-padding: 24px;

    --card-border:
        1px solid var(--color-border);

    --card-shadow:
        0 8px 32px rgba(0, 0, 0, 0.2);

    --transition-fast: 150ms ease;
    --transition-normal: 250ms ease;
    --hover-translate: -4px;
}
```

Utilizar tokens semánticos en los componentes.

No repetir valores HEX directamente en múltiples componentes.

Validar el contraste de las combinaciones de texto y fondo antes de utilizarlas.

## 8. TIPOGRAFÍA

Utilizar una combinación editorial, moderna y tecnológica.

| Uso | Fuente |
|---|---|
| Encabezados | Space Grotesk |
| Contenido | Inter |
| Código y elementos técnicos | JetBrains Mono |

Escala tipográfica:

| Elemento | Tamaño |
|---|---|
| Display | 48–56 px |
| H1 | 36–40 px |
| H2 | 28–32 px |
| H3 | 20–24 px |
| Body | 14–16 px |
| Caption | 12–13 px |

Utilizar `clamp()` cuando sea conveniente para adaptar los tamaños a diferentes resoluciones.

Los encabezados deben tener mayor protagonismo visual que los elementos decorativos.

Priorizar fuentes locales o alternativas de sistema para evitar dependencias externas innecesarias.

## 9. HEADER Y NAVEGACIÓN

Modificar el header existente dentro de `BaseLayout.astro` sin alterar su responsabilidad arquitectónica.

Mantener una navegación compacta, minimalista y profesional.

### Inglés

- Home.
- Experience.
- Projects.
- Notes.

### Español

- Inicio.
- Experiencia.
- Proyectos.
- Notas.

Incluir:

- Identidad tipográfica: César Vega.
- Selector de idioma.
- Selector de tema claro/oscuro.
- Indicador de página activa.
- Acceso a perfiles profesionales existentes, cuando estén configurados.

No inventar URLs de LinkedIn u otros perfiles.

El header debe integrarse visualmente con el Bento Grid.

Evitar barras de navegación demasiado altas o con elementos que compitan con el contenido principal.

## 10. HOME — ASYMMETRIC BENTO GRID

La página de inicio será el principal elemento diferenciador del portafolio.

Implementar un Bento Grid asimétrico de 12 columnas mediante CSS Grid.

Características:

- Contenedor centrado.
- Ancho máximo de 1200 px.
- Separación de 16–20 px.
- Bordes redondeados de 16–24 px.
- Tarjetas de diferentes proporciones.
- Composición compacta.
- Jerarquía visual clara.
- Variedad gráfica entre tarjetas.
- Alturas adaptables al contenido.

No implementar un Hero tradicional que ocupe toda la pantalla.

La presentación profesional debe formar parte del Bento Grid.

### 10.1. Distribución principal

| Tarjeta | Columnas | Altura orientativa |
|---|---:|---:|
| Professional Introduction | 8 | 300 px |
| Professional Identity | 4 | 300 px |
| Core Strengths | 4 | 360 px |
| Featured Projects | 8 | 360 px |
| Technology Stack | 8 | 280 px |
| Contact | 4 | 280 px |
| Recent Experience | 7 | Adaptable |
| Latest Notes | 5 | Adaptable |

Las alturas son orientativas y no deben provocar recortes de contenido.

Las primeras seis tarjetas deben conservar la composición visual propuesta originalmente.

Las tarjetas de experiencia reciente y últimas notas se incorporan como una extensión natural del Bento Grid, respetando las funcionalidades establecidas en el README.

## 11. COMPONENTES DEL BENTO GRID

### 11.1. Professional Introduction Card

Tarjeta principal de presentación.

Fondo Deep Blue.

Contenido principal:

**César Fernando Vega Vázquez**

**Senior Software Engineer | Software Architect | .NET Specialist**

Texto introductorio en inglés:

> Senior software engineer with over 20 years of experience in enterprise software development, software architecture, systems integration and legacy modernization.

Texto introductorio en español:

> Ingeniero de software senior con más de 20 años de experiencia en desarrollo de soluciones empresariales, arquitectura de software, integración de sistemas y modernización de plataformas legadas.

Utilizar el perfil profesional existente como fuente de datos.

Incluir accesos a:

- Experience.
- Projects.
- Download CV.

Localizar los textos según el idioma.

La tipografía debe ser el elemento visual dominante.

Evitar mensajes comerciales genéricos o afirmaciones profesionales no respaldadas por los CV.

### 11.2. Professional Identity Card

Tarjeta vertical de identidad profesional.

Fondo con degradado entre Royal Navy y Electric Blue.

Utilizar:

- Identidad gráfica relacionada con ingeniería de software.
- Elementos geométricos.
- Ilustraciones abstractas de tecnología.
- Iconografía relacionada con código y arquitectura.

Tomar como inspiración el símbolo de microprocesador y código utilizado en los CV.

No generar una fotografía ficticia del profesional.

Si existe una fotografía real y autorizada, permitir incorporarla sin modificar la estructura de la tarjeta.

La composición debe mantener un fuerte carácter visual.

### 11.3. Core Strengths Card

Tarjeta dedicada a las principales fortalezas profesionales.

Fondo con degradado Royal Blue hacia Deep Blue.

Destacar:

- 20+ years of experience.
- Software Architecture.
- .NET Ecosystem.
- Technical Leadership.
- Legacy Modernization.
- Enterprise Integration.
- Complex Problem Solving.
- AI-assisted Development.

Incluir como dato verificable el liderazgo de equipos de hasta 20 personas.

No representar habilidades mediante porcentajes, barras de progreso o métricas subjetivas.

Utilizar números grandes, encabezados, iconografía y composiciones tipográficas.

Incorporar elementos geométricos parcialmente recortados por los límites de la tarjeta.

### 11.4. Featured Projects Card

Tarjeta horizontal de gran tamaño.

Fondo Midnight Blue con elementos gráficos en tonalidades azules.

Obtener los proyectos desde las Content Collections existentes.

Cada proyecto destacado debe mostrar:

- Título.
- Contexto.
- Rol profesional.
- Stack tecnológico.
- Descripción breve.
- Imagen, ilustración o diagrama, cuando exista.
- Acceso a la página de detalle.

Considerar, cuando estén documentados en el contenido existente, los siguientes casos profesionales respaldados por los CV:

**Financial Document Management**

Modernización de una solución de manejo de documentos financieros de una institución financiera.

Tecnologías:

- Blazor 10.
- .NET 10.
- Clean Architecture.
- MediatR.
- EF Core.
- ADO.NET.
- Keycloak.
- OpenID Connect.
- JWT.
- IBM MQ.

**Transportation Management System**

Sistema de gestión de transporte, viajes, liquidaciones y facturación electrónica.

Tecnologías y funcionalidades:

- ASP.NET Core.
- Aurelia.
- EF Core.
- PostgreSQL.
- CFDI.
- Carta Porte.
- GitHub Actions.
- IIS.

**Enterprise Inventory Solutions**

Soluciones empresariales de inventario.

Tecnologías:

- Angular.
- .NET Microservices.
- Azure.

**Point of Sale System**

Sistema de punto de venta desarrollado mediante arquitectura orientada a servicios y microservicios.

Tecnologías:

- ASP.NET Core.
- Aurelia.
- C#.
- EF Core.

Los proyectos deben conservar su información real.

No inventar capturas de pantalla de sistemas existentes.

Si no existen recursos gráficos autorizados, utilizar diagramas conceptuales o ilustraciones abstractas identificadas como tales.

No inventar resultados cuantitativos, porcentajes de mejora o métricas de negocio.

No revelar nombres de clientes confidenciales, infraestructura interna, código propietario o información financiera.

### 11.5. Technology Stack Card

Tarjeta dedicada a las competencias tecnológicas.

Presentar los iconos y nombres mediante una composición visual dinámica y ligeramente asimétrica.

Evitar una cuadrícula uniforme de logotipos.

La tarjeta de inicio debe mostrar una selección representativa.

La página de experiencia debe conservar el catálogo completo.

#### Backend y arquitectura

- C#.
- .NET Framework.
- .NET Core.
- .NET 6–10.
- ASP.NET Core.
- Web API.
- Clean Architecture.
- MediatR.
- CQRS.
- Unit of Work.
- Microservices.
- REST.
- SOAP.
- SignalR.

#### Frontend

- Blazor 10.
- Angular.
- AngularJS.
- Aurelia.
- JavaScript.
- HTML.
- CSS.
- Bootstrap.

Presentar React y Next.js como tecnologías de las que se tienen conocimientos, respetando el nivel indicado en los CV.

#### Datos e integración

- SQL Server.
- PostgreSQL.
- Oracle.
- EF Core.
- EF 6.
- ADO.NET.
- T-SQL.
- PL/SQL.
- PL/pgSQL.
- IBM MQ.
- Keycloak.
- OAuth 2.0.
- OpenID Connect.
- JWT.

#### DevOps e infraestructura

- Git.
- GitHub Actions.
- IIS.
- Azure.
- Deployment Automation.
- Server Migration.

#### IA aplicada

- AI-assisted Development.
- Prompt Engineering.
- Agents.
- Skills.

Presentar las siguientes tecnologías como áreas de exploración:

- MCP.
- RAG.
- Agentic Workflows.

No presentar al profesional como especialista consolidado en IA cuando los CV describen una adopción progresiva.

#### Tecnologías complementarias

- VB.NET.
- WPF.
- XAML.
- Windows Forms.
- Silverlight.
- WCF.
- ASP.NET Web Forms.
- Node.js.

Utilizar los datos existentes en `src/data/site.ts`.

No duplicar manualmente el catálogo de tecnologías dentro de los componentes.

### 11.6. Contact Card

Tarjeta de contacto con mayor luminosidad visual.

Utilizar un degradado entre Royal Blue y Electric Blue, asegurando contraste suficiente.

Texto sugerido en inglés:

> Let's connect.

Texto sugerido en español:

> Estemos en contacto.

Incluir:

- Correo profesional configurado.
- GitHub.
- LinkedIn, si existe una URL configurada.
- Descarga del CV correspondiente al idioma.
- Ubicación general: Culiacán, Sinaloa, México.

Utilizar un botón circular con flecha como elemento gráfico y funcional.

No publicar la fecha de nacimiento.

No publicar el teléfono directamente en la interfaz sin autorización explícita.

Antes de publicar los CV descargables, verificar que el profesional autoriza la exposición de los datos personales contenidos en ellos.

No modificar silenciosamente los PDF originales.

No implementar formularios que requieran un backend o servicios de pago.

### 11.7. Recent Experience Card

Tarjeta de experiencia profesional reciente.

Mostrar las dos actividades profesionales actuales indicadas en los CV:

**NEORIS**

Senior Non-SAP Developer.

Junio de 2018 – Actualidad.

**Independent Consulting**

Full Stack Developer.

Junio de 2008 – Actualidad.

Respetar que ambas actividades se desarrollan durante periodos simultáneos.

Incluir:

- Empresa o actividad.
- Puesto.
- Periodo.
- Descripción breve.
- Enlace a la trayectoria completa.

Obtener los datos desde `src/data/experience.ts`.

No duplicar información dentro del componente.

### 11.8. Latest Notes Card

Tarjeta de últimas notas técnicas.

Obtener los artículos publicados desde las Content Collections.

Mostrar:

- Título.
- Descripción.
- Fecha.
- Etiquetas, cuando estén disponibles.
- Enlace a la nota.

Excluir contenido marcado como `draft: true`.

No generar artículos ficticios para llenar espacios.

Si no existen notas publicadas, utilizar un estado vacío discreto y localizado.

## 12. PÁGINA DE EXPERIENCIA

Mantener las rutas:

- `/experience/`
- `/es/experiencia/`

Utilizar la misma identidad visual Deep Blue, pero adaptar la composición a una página de lectura.

No forzar un Bento Grid para toda la trayectoria profesional.

Utilizar una combinación de:

- Encabezado editorial.
- Tarjetas de experiencia.
- Timeline profesional.
- Grupos de competencias.
- Bloques de formación académica.

### 12.1. Experiencia actual

- NEORIS — Senior Non-SAP Developer.
- Consultoría independiente — Full Stack Developer.

### 12.2. Experiencia anterior

Mantener la trayectoria completa:

| Organización | Puesto | Periodo |
|---|---|---|
| SALUD DIGNA S.A.P. | Project Lead | Feb. 2017 – Jun. 2018 |
| PRIMUS LABS | Software Architect | Ene. 2016 – Feb. 2017 |
| SUKARNE | Head of Development | Mar. 2014 – Dic. 2015 |
| WRP | Software Developer | Sep. 2013 – Mar. 2014 |
| HOMEX | Head of Software Architecture | Ene. 2013 – Sep. 2013 |
| HOMEX | Technical Improvement Lead | Ene. 2012 – Dic. 2012 |
| HOMEX | Software Architect | Feb. 2008 – Dic. 2011 |
| INTEGRA-LAB | Windows Forms Developer | Abr. 2004 – Ene. 2008 |

Localizar los puestos y periodos según el idioma.

Conservar las responsabilidades y logros documentados en los CV.

No eliminar experiencia anterior para simplificar el diseño.

### 12.3. Formación académica

**Instituto Tecnológico de Culiacán**

1999–2004.

Estudios de Licenciatura en Informática no concluidos.

**CBTis No. 224**

1996–1999.

Certificado de especialidad como técnico programador.

No presentar estudios no concluidos como títulos universitarios obtenidos.

### 12.4. Competencias complementarias

- Liderazgo técnico.
- Comunicación con clientes.
- Resolución de problemas complejos.
- Transferencia de conocimiento.
- Capacitación técnica.
- Documentación.
- Automatización de despliegues.
- Aprendizaje continuo.

## 13. PÁGINA DE PROYECTOS

Mantener las rutas:

- `/projects/`
- `/es/proyectos/`

Utilizar un grid de proyectos con tarjetas de diferentes dimensiones cuando la cantidad y naturaleza del contenido lo permitan.

Cada tarjeta debe incluir:

- Identidad visual.
- Título.
- Resumen.
- Tecnologías.
- Acceso al detalle.

Mantener los proyectos en:

```text
src/content/proyectos/en/
src/content/proyectos/es/
```

Conservar los esquemas Zod existentes.

### 13.1. Detalle de proyecto

La página de detalle debe priorizar la lectura y explicación técnica.

Estructura conceptual:

1. Project Overview.
2. Business Context.
3. Professional Role.
4. Technical Challenges.
5. Architecture and Solution.
6. Technology Stack.
7. Results.
8. Technical Lessons.

Utilizar únicamente las secciones respaldadas por el contenido disponible.

No exigir nuevos campos obligatorios en los esquemas existentes solamente por razones visuales.

Los diagramas y fragmentos de código deben integrarse con el sistema de diseño Deep Blue.

## 14. PÁGINA DE NOTAS

Mantener las rutas:

- `/notes/`
- `/es/notas/`

Utilizar un diseño editorial técnico.

La página de listado debe mostrar tarjetas compactas, mientras que las páginas de lectura deben priorizar la legibilidad.

Mantener los artículos en:

```text
src/content/notas/en/
src/content/notas/es/
```

Conservar:

- Front matter.
- Slugs.
- Localización.
- Fechas.
- Etiquetas existentes.
- Soporte de borradores.

Aplicar estilos coherentes a:

- Encabezados.
- Párrafos.
- Listas.
- Tablas.
- Citas.
- Fragmentos de código.
- Imágenes.
- Enlaces.

No introducir un CMS ni una base de datos.

## 15. INTERNACIONALIZACIÓN

Respetar el mecanismo existente.

Inglés como idioma principal:

```text
/
 /experience/
 /projects/
 /notes/
```

Español como idioma secundario:

```text
/es/
 /es/experiencia/
 /es/proyectos/
 /es/notas/
```

Mantener los textos de interfaz en `src/i18n.ts`.

Mantener los datos profesionales bilingües en los archivos existentes.

Ambos idiomas deben compartir los mismos componentes y estructura visual.

El selector de idioma debe conservar la página actual, incluyendo páginas de detalle.

Los slugs de proyectos y notas deben coincidir entre idiomas.

No crear componentes visuales independientes para cada idioma.

No introducir librerías adicionales de internacionalización.

## 16. TRATAMIENTO GRÁFICO

Utilizar:

- Degradados suaves entre tonalidades azules.
- Composiciones geométricas abstractas.
- Elementos relacionados con ingeniería de software.
- Ilustraciones vectoriales.
- Sombras suaves.
- Bordes de bajo contraste.
- Texturas discretas.
- Iluminación ambiental azul.
- Composiciones visuales independientes por tarjeta.
- Iconografía consistente.

Cada tarjeta debe tener una personalidad visual diferente.

Por ejemplo:

- Introducción: predominio tipográfico.
- Identidad: predominio gráfico.
- Fortalezas: composición de datos y conceptos.
- Proyectos: predominio de imágenes y diagramas.
- Tecnologías: composición de iconos.
- Contacto: llamada a la acción.
- Experiencia: composición cronológica.
- Notas: composición editorial.

Evitar:

- Exceso de neón.
- Glassmorphism exagerado.
- Animaciones invasivas.
- Apariencia de videojuego.
- Estética cyberpunk.
- Apariencia de terminal o IDE.
- Fondos excesivamente saturados.
- Tarjetas visualmente idénticas.
- Indicadores ficticios.
- Fotografías genéricas de personas programando.
- Imágenes de sistemas que no correspondan a proyectos reales.

## 17. INTERACCIONES

Implementar microinteracciones discretas mediante CSS.

- Elevación de tarjetas de hasta 4 px.
- Cambios sutiles en bordes.
- Transiciones de 150–300 ms.
- Movimiento moderado de elementos decorativos.
- Indicadores de foco accesibles.
- Transiciones de tema.
- Estados hover en elementos interactivos.

No utilizar animaciones continuas que distraigan al visitante.

No hacer que tarjetas sin acciones parezcan interactivas.

Respetar `prefers-reduced-motion`.

Evitar dependencias de animación externas.

## 18. RESPONSIVE DESIGN

### Desktop

- Grid de 12 columnas.
- Distribución asimétrica completa.
- Contenedor máximo de 1200 px.

### Tablet

- Grid de 6 columnas.
- Reorganización de tarjetas.
- Mantener jerarquía y variedad visual.

### Mobile

- Grid de una columna.
- Tarjetas apiladas verticalmente.
- Alturas determinadas por el contenido.
- Navegación compacta.
- Elementos táctiles accesibles.
- Sin desplazamiento horizontal.

Utilizar CSS Grid, Flexbox, media queries y funciones CSS modernas.

No duplicar componentes para implementar diferentes resoluciones.

## 19. ACCESIBILIDAD

Mantener como objetivo WCAG 2.2 AA.

Considerar:

- Contraste suficiente.
- Navegación mediante teclado.
- Indicadores de foco visibles.
- HTML semántico.
- Jerarquía correcta de encabezados.
- Textos alternativos.
- Etiquetas accesibles.
- Preferencias de movimiento reducido.
- Controles accesibles para idioma y tema.

La estética no debe comprometer la accesibilidad.

## 20. SEO Y RENDIMIENTO

Preservar las funcionalidades existentes:

- Títulos por página.
- Descripciones por página.
- Canonical URLs.
- Hreflang.
- Sitemap.
- Rutas localizadas.
- Generación estática.

Mantener la URL principal:

```text
https://cfvega81.github.io
```

Optimizar imágenes y recursos visuales.

Evitar JavaScript innecesario en el cliente.

Priorizar HTML y CSS generados estáticamente.

No introducir servicios externos obligatorios.

## 21. DESPLIEGUE

Mantener el workflow existente:

```text
.github/workflows/deploy.yml
```

Preservar la publicación automática mediante:

- `withastro/action`.
- `actions/deploy-pages`.

Mantener el despliegue asociado a la rama `main`.

No modificar el workflow salvo que exista una necesidad técnica demostrable.

El sitio debe continuar funcionando mediante GitHub Pages sin costos recurrentes.

## 22. VALIDACIONES

Ejecutar:

```bash
npm run build
```

Verificar:

- Compilación correcta.
- Rutas en inglés.
- Rutas en español.
- Navegación entre idiomas.
- Localización de páginas de detalle.
- Persistencia del tema.
- Renderizado de proyectos.
- Renderizado de notas.
- Exclusión de borradores.
- Accesibilidad mediante teclado.
- Diseño responsive.
- Enlaces internos.
- Canonical URLs.
- Hreflang.
- Sitemap.
- Compatibilidad con GitHub Pages.

Ejecutar las validaciones adicionales que ya existan en el repositorio.

No instalar nuevas herramientas de validación salvo que sean necesarias.

## 23. RESTRICCIONES

- No crear otro repositorio.
- No sustituir Astro.
- No actualizar versiones mayores.
- No incorporar frameworks CSS.
- No introducir un backend.
- No incorporar bases de datos.
- No introducir servicios de pago.
- No eliminar funcionalidades existentes.
- No alterar innecesariamente los esquemas de contenido.
- No duplicar datos profesionales.
- No inventar experiencia, certificaciones o proyectos.
- No exagerar competencias profesionales.
- No exponer información confidencial.
- No publicar datos personales adicionales sin autorización.
- No modificar los CV originales.
- No introducir burocracia documental.
- No publicar cambios remotos automáticamente sin autorización.

## 24. CRITERIOS DE ACEPTACIÓN

El resultado será aceptado cuando:

1. La página principal conserve la composición Asymmetric Bento Grid seleccionada.
2. Deep Blue sea el color dominante.
3. Exista variedad visual entre las tarjetas.
4. Se mantenga la estructura de seis tarjetas principales propuesta originalmente.
5. La experiencia reciente y las últimas notas se integren naturalmente al diseño.
6. El sitio transmita madurez profesional y experiencia en ingeniería de software.
7. Los datos profesionales coincidan con los CV.
8. Se mantenga la arquitectura establecida en el README.
9. Las versiones en inglés y español compartan el mismo diseño.
10. Los temas claro y oscuro funcionen correctamente.
11. Los proyectos y notas continúen administrándose mediante Markdown.
12. Se conserve la trayectoria profesional completa desde 2004.
13. No se introduzcan dependencias innecesarias.
14. El sitio compile correctamente.
15. El resultado sea compatible con GitHub Pages.
16. Sea posible incorporar nuevas tarjetas, proyectos y notas sin rediseñar el sitio.

## 25. ENTREGABLES

Implementar directamente sobre el repositorio existente:

- Layout visual actualizado.
- Design Tokens Deep Blue.
- Bento Grid asimétrico.
- Componentes visuales reutilizables.
- Header y navegación actualizados.
- Página de experiencia rediseñada.
- Listado y detalle de proyectos.
- Listado y detalle de notas.
- Tema claro y oscuro.
- Diseño responsive.
- Recursos gráficos necesarios.
- Integración con los datos existentes.
- Correcciones necesarias de accesibilidad.

Al finalizar, proporcionar un resumen breve de:

- Archivos modificados.
- Componentes creados o reutilizados.
- Decisiones relevantes.
- Validaciones ejecutadas.
- Problemas pendientes, si existen.

No generar documentación adicional innecesaria.

## INSTRUCCIÓN FINAL

Priorizar la fidelidad visual al diseño Asymmetric Bento Grid seleccionado sobre la introducción de nuevos conceptos gráficos.

La adaptación debe centrarse en la identidad Deep Blue, la distribución visual y la presentación profesional del contenido existente.

El README define la arquitectura.

Los CV definen el contenido profesional.

La referencia visual define el diseño.

Ninguno debe sustituirse arbitrariamente.

El resultado debe ser una evolución visual del portafolio existente, no una reconstrucción tecnológica.