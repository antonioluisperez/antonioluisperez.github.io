/* =============================================================
   Antonio Luis Pérez · Portfolio
   Solo lo necesario: i18n ES/EN y el año del footer.
   ============================================================= */

(() => {
    'use strict';

    /* ---------- i18n dictionaries ---------- */
    const I18N = {
        es: {
            skip_link: 'Saltar al contenido',
            nav_about: 'Sobre mí',
            nav_stack: 'Stack',
            nav_projects: 'Proyectos',
            nav_tools: 'Herramientas',
            nav_blog: 'Blog',
            nav_contact: 'Contacto',
            nav_home: 'Inicio',
            nav_cv: 'CV ↓',
            nav_cv_aria: 'Descargar CV',
            nav_main_aria: 'Principal',
            lang_aria: 'Idioma',
            menu_aria: 'Menú',
            blog_back: 'Volver al blog',
            post_more: 'Seguir leyendo',
            blog_h1: 'Guías de medición web',
            rec_title: 'Antonio Luis Pérez Carmona | CV y trayectoria | Analytics Engineer',

            sv_foot_rec: 'CV y trayectoria',

            hero_cta_cv: 'Descargar CV',



            about_tag: 'Sobre mí',
            about_title: 'De junior a liderar la medición de más de 1.000 webs',
            about_lead: 'Soy Antonio Luis Pérez Carmona, Analytics Engineer en Product Hackers desde noviembre de 2026. Vengo del marketing y me quedé por los datos. En menos de 2 años pasé de analista junior, en agosto de 2024, a liderar el equipo de medición de Paraty Tech.',
            about_h1: 'Medición web',
            about_p1: 'GA4 y GTM de principio a fin, en web y server-side. DataLayer a medida, Consent Mode v2, conversiones mejoradas de Google Ads y Meta CAPI.',
            about_h2: 'Datos y dashboards',
            about_p2: 'SQL en BigQuery y dashboards en Looker Studio y Power BI. En Paraty Tech montábamos dashboards automatizados que replicábamos a más de 100 clientes.',
            about_h3: 'Herramientas propias',
            about_p3: 'Analytics Copilot, una extensión gratuita para auditar la medición. También Roometrics, mi laboratorio de analítica sin cookies, y agentes de IA que revisan GTM y GA4.',
            about_cv: 'Descargar CV (PDF)',
            about_linkedin: 'Ver LinkedIn',
            rec_line: 'Más de 1.000 webs trackeadas a lo largo de mi trayectoria. Creador de Analytics Copilot.',

            timeline_tag: 'Trayectoria',
            timeline_title: 'Cómo llegué aquí',
            tl_uma_role: 'Grado en Marketing e Investigación de Mercados',
            tl_uma_text: 'Cuatro años de grado intentando ser un crack del marketing, para acabar descubriendo que lo que me enganchaba de verdad no eran las campañas bonitas sino los datos que venían detrás. Plot twist aceptado.',
            tl_taco_date: 'Sep 2022 → Abr 2025',
            tl_taco_role: 'De cocinero de línea a Shift Leader',
            tl_taco_text: 'Dirigía los turnos y el equipo del restaurante, y formaba a la gente nueva.',
            tl_windup_date: 'Sep 2024 → Abr 2025',
            tl_windup_role: 'Máster en Marketing Digital + Junior Digital Analyst',
            tl_windup_text: 'Máster de 532h en marketing digital mientras trabajaba como Junior Digital Analyst. Mi primer asalto a la analítica real, con GA4, GTM, DataLayer, dashboards y auditorías de tracking junto a equipos de Paid, SEO y CRO. El momento «ah, esto es lo que quiero hacer».',
            tl_talent_role: 'Finalista de FYCMA y Diario SUR',
            tl_talent_text: 'Elegido entre los 25 finalistas de un programa de tres días de FYCMA y Diario SUR. Tres días conociendo empresas de Málaga y a gente de mi edad haciendo cosas bastante más raras que las mías.',
            tl_paraty_date: 'Abr 2025 → Oct 2026',
            tl_paraty_text: 'Empecé como Web & Data Analyst y en mayo de 2026 pasé a liderar un equipo de 3 personas que medía más de 1.000 webs de hoteles y sus motores de reserva. Definí el estándar de medición del equipo, decidía qué se medía en cliente y qué en server-side, y formé al equipo en GA4, GTM server-side y Consent Mode v2.',
            tl_paraty_role: 'Web & Data Analyst y Web Analytics Team Lead',
            tl_ph_date: 'Desde nov 2026',
            tl_bigschool_role: 'Máster en Data Science e IA, 400 h',
            tl_bigschool_text: '400 horas de Python, SQL, machine learning, IA explicable y analítica en cloud, con proyectos reales.',
            tl_current: 'Actual',
            tl_done: 'Completado',

            stack_tag: 'Stack',
            stack_title: 'Las herramientas con las que me muevo cada día',
            stack_core_title: 'Python y SQL',
            stack_viz_title: 'Analítica y Viz',
            stack_meas_title: 'Medición y privacidad',
            chip_ec: 'Conversiones mejoradas',
            chip_ab: 'Tests A/B',
            stack_cloud_title: 'Cloud y DevOps',
            stack_data_title: 'Ingeniería de datos',
            stack_certs: 'Certificaciones',
            certs_aria: 'Insignias de certificación',
            stack_lang: 'Inglés, B2 First',
            stack_az: 'Azure AZ-900, en curso',

            proj_tag: 'Proyectos',
            proj_title: 'Proyectos personales',
            proj_rm_title: 'Roometrics, analítica web sin cookies',
            proj_rm_text: 'Mi proyecto personal y mi laboratorio. Analítica web que no pone cookies ni guarda IPs, así que tampoco necesita banner. Cada visita se convierte en un código anónimo con claves que rotan cada día, y no queda nada que consentir. Se instala en dos líneas o desde GTM, y los datos no salen de Europa. Salió de una frase que me da rabia precisamente porque es verdad. Cuando algo es gratis, el producto eres tú.',
            proj_rm_m2: 'líneas para instalarlo',
            proj_rm_m3: 'rotación de claves',
            proj_rm_m4_val: 'UE',
            proj_rm_m4: 'servidores',
            proj_rm_cta: 'Ver Roometrics',
            proj_rm_meta: 'Proyecto personal, 2026',
            tools_tag: 'Herramientas',
            tools_title: 'Herramientas que monto cuando lo de fuera no encaja',
            tools_lead: 'Cosas que me hacían falta y no existían, o existían mal. Las uso yo y las dejo publicadas. Sin cuentas y sin que tus datos salgan de tu navegador.',
            tool_ac_tagline: 'QA de analítica web en un clic, dentro de Chrome.',
            tool_ac_text: 'Extensión de Chrome con 10 herramientas para auditar GA4, GTM, Google Ads, Meta y Consent Mode. Sigue una venta del anuncio a la compra, graba el dataLayer página a página y saca capturas de página completa anotadas. Todo en el navegador, sin abrir el Network y sin enviar un solo dato fuera.',
            tool_ac_chip_9: '10 herramientas',
            tool_ac_chip_stack: 'GA4 + Ads + Consent',
            tool_blurr_tagline: 'Tacha datos sensibles sin que salgan de tu equipo.',
            tool_blurr_text: 'La mayoría de filtraciones de datos no son hackeos. Pasan cuando alguien sube un pantallazo con emails o IDs de usuario a la primera web de «blur online» que encuentra. Blurr Tool funciona 100% en tu navegador. Sueltas una imagen o un PDF, tachas lo sensible y descargas. Cero uploads, cero tracking, cero letra pequeña.',
            tool_chip_local: '100% local',
            tool_chip_formats: 'Imágenes + PDF',
            tool_chip_modes: 'Pixelar o Blur',
            tool_chip_os: 'Open source',
            tool_chip_notrack: 'Sin tracking',
            tool_utm_tagline: 'Construye URLs con UTMs consistentes y valida los que ya tienes.',
            tool_utm_text: 'Formulario con plantillas por canal, preview en vivo y validación que caza params faltantes, espacios, mayúsculas y valores fuera de convención. Modo bulk para generar muchas URLs a la vez desde CSV. Historial local y cero uploads.',
            tool_utm_chip_combo: 'Builder + Validador',
            tool_utm_chip_templates: 'Plantillas por canal',
            tool_utm_chip_bulk: 'Modo bulk',

            lp_back: 'Volver al inicio',




            contact_tag: 'Contacto',
            contact_title: 'Escríbeme',
            form_name: 'Nombre',
            form_company: 'Empresa',
            form_optional: '(opcional)',
            form_email: 'Email',
            form_need_5: 'Otra cosa',
            form_send: 'Enviar mensaje',
            form_legal: 'Tus datos se usan solo para responderte. Nada de listas ni de terceros.',
            form_sending: 'Enviando...',
            form_ok: 'Mensaje enviado. Te respondo en cuanto lo lea.',
            form_err: 'No se ha podido enviar. Escríbeme a alpcmalaga@gmail.com y lo vemos.',
            form_err_campos: 'Revisa los campos marcados antes de enviar.',
            form_err_captcha: 'No he podido comprobar que no eres un robot. Vuelve a intentarlo, y si sigue fallando escríbeme a alpcmalaga@gmail.com.',
            form_err_frecuencia: 'Demasiados envíos seguidos. Espera un minuto y vuelve a intentarlo.',
            form_mailto: 'Se abre tu correo con el mensaje listo. Dale a enviar y me llega.',
            contact_cv: 'CV en PDF',
            contact_reply: 'Suelo responder en el día.',

            footer_cookies: 'Preferencias de cookies',

            consent_title: 'Cookies',
            consent_text: 'Venga va, el mismo rollo de siempre con las cookies y el consentimiento. Lo siento, soy Analytics Engineer y necesito tenerlo todo medido y bajo control.',
            consent_accept: 'Aceptar',
            consent_reject: 'Rechazar',

            nf_title: 'Aquí no hay datos',
            nf_text: 'Esta página no existe. O existió y ya no, que viene a ser lo mismo para ti. Vuelve al principio, que ahí sí hay cosas.',
            nf_back: 'Volver al inicio',

            // Home en modo marca (23-10-2026)
            m_title: 'Antonio Luis Pérez | Analytics Engineer',
            m_sub: 'Creador de Analytics Copilot, una extensión gratuita para auditar GA4, GTM y Consent Mode.',
            m_tags_aria: 'Lo que mido',
            m_follow: 'Sígueme en LinkedIn ↗',
            m_try_copilot: 'Prueba Analytics Copilot →',
            m_posts_tag: 'En LinkedIn',
            m_posts_title: 'Lo que publico',
            m_posts_1a: 'Diagnósticos reales',
            m_posts_1b: ' de medición, paso a paso.',
            m_posts_2: 'Las herramientas que construyo.',
            m_posts_3: 'Novedades de medición web en cuanto salen.',
            m_posts_4: 'Cómo aprender medición rápido si estás empezando.',
            m_tools_title: 'Lo que he construido',
            m_ac_meta: 'Extensión de Chrome gratuita y de código abierto',
            m_ac_text: 'Audita GA4, GTM, Google Ads y Consent Mode desde el navegador, sin abrir la pestaña Network. Funciona en local y no envía ningún dato fuera.',
            m_note: 'sustituye a todas mis extensiones',
            m_ac_install: 'Añadir a Chrome ↗',
            m_ac_more: 'Ver la extensión →',
            m_rm_meta: 'Proyecto personal',
            m_rm_text: 'Mi laboratorio de analítica web sin cookies ni banner de consentimiento. Mide esta misma web.',
            m_tools_all: 'Todas las herramientas →',
            m_blog_title: 'Guías de medición',
            m_blog_lead: 'En español, de momento.',
            m_blog_all: 'Todo el blog →',
            m_about_cv: 'CV y trayectoria completa →',
            m_ct_title: 'Escríbeme',
            m_ct_lead: 'Para charlas, podcasts o colaboraciones.',
            m_ct_place: 'Málaga, España',
            m_form_topic: '¿De qué se trata?',
            m_form_talk: 'Una charla o un podcast',
            m_form_collab: 'Una colaboración',
            m_form_copilot: 'Analytics Copilot',
            m_form_msg: 'Cuéntame',
            m_lead_a: 'En Product Hackers. ',
            m_lead_b1: 'Más de ',
            m_lead_b2: ' webs trackeadas',
            m_cinta: 'Herramientas con las que trabajo',
            m_lead_c: ' a lo largo de mi trayectoria.',
            m_posts_note: 'con capturas y sin datos de clientes',
            m_game_tag: 'Diagnóstico de ejemplo',
            m_game_title: '¿Eres capaz de encontrar el fallo viendo un gráfico?',
            m_game_lead: 'Sesiones diarias en GA4 de una tienda online inventada. Algo se rompió y no ha vuelto. Haz clic en el día en que empezó.',
            m_game_note: 'haz clic donde se rompió',
            m_game_reveal: 'Ver la solución',
            m_game_aria: 'Gráfica de sesiones diarias. Muévete por los días con las flechas y elige uno con Enter.',
            m_game_nojs: 'La gráfica necesita JavaScript.',
            m_ac_meta_a: 'Extensión de Chrome ',
            m_ac_meta_b: 'gratuita y de código abierto',
            m_blog_note: 'empieza por la de GA4',
            m_about_title_a: 'De junior a liderar un equipo de medición en ',
            m_about_title_b: 'menos de dos años',
            m_about_lead: 'Vengo del marketing y me quedé por los datos.',
            m_tl1_date: 'Ago 2024',
            m_tl1_role: 'Junior Digital Analyst',
            m_tl2_date: 'Abr 2025',
            m_tl2_role: 'Web & Data Analyst en Paraty Tech',
            m_tl2_sub: 'Dashboards automatizados replicados a más de 100 clientes',
            m_tl3_date: 'May 2026',
            m_tl3_role: 'Web Analytics Team Lead',
            m_tl3_sub: 'Un equipo de 3 y más de 1.000 webs de hoteles',
            m_tl4_date: 'Nov 2026',
            m_tl4_role: 'Analytics Engineer en Product Hackers',
            m_tl_note: 'y esto acaba de empezar',

            // Página de herramientas (/herramientas/)
            t_title: 'Herramientas de analítica web | Antonio Luis Pérez',
            t_h1: 'Herramientas de analítica web que he construido',
            t_lead: 'Las construí porque me hacían falta para auditar y medir webs. Casi todas son gratuitas y funcionan en local.',
            t_prod_tag: 'Las que más uso',
            t_prod_title: 'Una extensión y un laboratorio',
            t_rm_text: 'Mide visitas, fuentes, campañas y ventas sin identificar a nadie, así que la web que lo usa no necesita banner de cookies. Corre sobre Cloudflare y mide esta misma página.',
            t_rm_cta: 'Ver Roometrics ↗',
            t_rm_tag: 'Mi laboratorio de analítica web sin cookies ni banner de consentimiento.',
            t_ac_tag: 'QA de GA4, GTM, Google Ads y Consent Mode desde Chrome.',
            t_ac_text: 'Diez herramientas en el popup, el panel de DevTools o anclada a la derecha del navegador, sin abrir la pestaña Network. El recorrido de compra en GA4, Google Ads y Meta, Consent Mode, el dataLayer en vivo y capturas de página completa con anotaciones. Todo en local.',
            t_free_tag: 'Utilidades gratuitas',
            t_free_title: 'Para usar ahora mismo',
            t_utm_tag: 'Construye y valida URLs con UTM, también por lotes desde un CSV.',
            t_blurr_tag: 'Tapa datos sensibles en imágenes y PDF sin subir nada.',
            t_free_meta: 'Web gratuita y 100 % local',
            t_ag_tag: 'Agentes de IA',
            t_ag_title: 'En construcción',
            t_ag_lead: 'Estoy convirtiendo en herramientas los agentes con los que audito GTM y GA4, pruebo el tracking en el navegador y analizo datos en BigQuery. Los iré enseñando en LinkedIn según estén listos.',

            thankyou_title: '¡Gracias por descargar mi CV!',
            thankyou_sub: 'La descarga debería arrancar sola. Mientras, échale un ojo al resto de la web.',
            thankyou_cta: 'Volver al inicio',
            thankyou_retry: '¿No arrancó? Haz click aquí.'
        },
        en: {
            skip_link: 'Skip to content',
            nav_about: 'About',
            nav_stack: 'Stack',
            nav_projects: 'Projects',
            nav_tools: 'Tools',
            nav_blog: 'Blog',
            nav_contact: 'Contact',
            nav_home: 'Home',
            nav_cv: 'CV ↓',
            nav_cv_aria: 'Download CV',
            nav_main_aria: 'Main',
            lang_aria: 'Language',
            menu_aria: 'Menu',
            blog_back: 'Back to the blog',
            post_more: 'Keep reading',
            blog_h1: 'Web measurement guides',
            rec_title: 'Antonio Luis Pérez Carmona | CV and career | Analytics Engineer',

            sv_foot_rec: 'CV and career',

            hero_cta_cv: 'Download CV',



            about_tag: 'About',
            about_title: 'From junior to leading the measurement of 1,000+ websites',
            about_lead: 'I am Antonio Luis Pérez Carmona, Analytics Engineer at Product Hackers since November 2026. I came from marketing and stayed for the data. In under 2 years I went from junior analyst, in August 2024, to leading the measurement team at Paraty Tech.',
            about_h1: 'Web measurement',
            about_p1: 'GA4 and GTM end to end, on web and server-side. Custom dataLayer, Consent Mode v2, Google Ads enhanced conversions and Meta CAPI.',
            about_h2: 'Data and dashboards',
            about_p2: 'SQL in BigQuery and dashboards in Looker Studio and Power BI. At Paraty Tech we built automated dashboards that we rolled out to 100+ clients.',
            about_h3: 'My own tools',
            about_p3: 'Analytics Copilot, a free extension to audit measurement. Also Roometrics, my cookieless analytics lab, and AI agents that review GTM and GA4.',
            about_cv: 'Download CV (PDF)',
            about_linkedin: 'View LinkedIn',
            rec_line: '1,000+ websites tracked throughout my career. Creator of Analytics Copilot.',

            timeline_tag: 'Journey',
            timeline_title: 'How I got here',
            tl_uma_role: 'BA in Marketing and Market Research',
            tl_uma_text: "Four years chasing a marketing career, only to find out what really hooked me wasn't the pretty campaigns but the data behind them. Plot twist accepted.",
            tl_taco_date: 'Sep 2022 → Apr 2025',
            tl_taco_role: 'From line cook to Shift Leader',
            tl_taco_text: 'I ran the shifts and the restaurant team, and trained new hires.',
            tl_windup_date: 'Sep 2024 → Apr 2025',
            tl_windup_role: 'Master in Digital Marketing + Junior Digital Analyst',
            tl_windup_text: "A 532h digital marketing master while working as a Junior Digital Analyst. My first real dive into analytics, with GA4, GTM, DataLayer, dashboards and tracking audits alongside Paid, SEO and CRO teams. The 'yeah, this is what I want to do' moment.",
            tl_talent_role: 'Finalist, FYCMA and Diario SUR',
            tl_talent_text: 'Picked as one of 25 finalists in a three day program run by FYCMA and Diario SUR. Three days meeting companies from Málaga and people my age doing far stranger things than I do.',
            tl_paraty_date: 'Apr 2025 → Oct 2026',
            tl_paraty_text: "I started as a Web & Data Analyst and in May 2026 moved on to lead a team of 3 that measured 1,000+ hotel websites and their booking engines. I set the team's measurement standard, decided what was measured client-side and what server-side, and trained the team in GA4, server-side GTM and Consent Mode v2.",
            tl_paraty_role: 'Web & Data Analyst and Web Analytics Team Lead',
            tl_ph_date: 'Since Nov 2026',
            tl_bigschool_role: 'Master in Data Science and AI, 400 h',
            tl_bigschool_text: '400 hours of Python, SQL, machine learning, explainable AI and cloud analytics, on real projects.',
            tl_current: 'Current',
            tl_done: 'Completed',

            stack_tag: 'Stack',
            stack_title: 'Tools I reach for every day',
            stack_core_title: 'Python & SQL',
            stack_viz_title: 'Analytics & Viz',
            stack_meas_title: 'Measurement & privacy',
            chip_ec: 'Enhanced conversions',
            chip_ab: 'A/B testing',
            stack_cloud_title: 'Cloud & DevOps',
            stack_data_title: 'Data engineering',
            stack_certs: 'Certifications',
            certs_aria: 'Certification badges',
            stack_lang: 'English, B2 First',
            stack_az: 'Azure AZ-900, in progress',

            proj_tag: 'Projects',
            proj_title: 'Personal projects',
            proj_rm_title: 'Roometrics, cookieless web analytics',
            proj_rm_text: 'My personal project and my lab. Web analytics that sets no cookies and stores no IPs, so it does not need a banner either. Every visit becomes an anonymous code with keys that rotate daily, so there is nothing left to consent to. Two lines to install, or straight from GTM, and the data never leaves Europe. It came out of a line that annoys me precisely because it is true. When something is free, you are the product.',
            proj_rm_m2: 'lines to install it',
            proj_rm_m3: 'key rotation',
            proj_rm_m4_val: 'EU',
            proj_rm_m4: 'servers',
            proj_rm_cta: 'See Roometrics',
            proj_rm_meta: 'Personal project, 2026',
            tools_tag: 'Tools',
            tools_title: 'Small tools I ship when nothing off-the-shelf fits',
            tools_lead: 'Things I needed that did not exist, or existed badly. I use them myself and leave them published. No accounts, and your data never leaves your browser.',
            tool_ac_tagline: 'One-click web analytics QA, inside Chrome.',
            tool_ac_text: 'Chrome extension with 10 tools to audit GA4, GTM, Google Ads, Meta and Consent Mode. It follows a sale from ad to purchase, records the dataLayer page by page and takes annotated full-page screenshots. All in the browser, without opening the Network tab and without a single byte leaving it.',
            tool_ac_chip_9: '10 tools',
            tool_ac_chip_stack: 'GA4 + Ads + Consent',
            tool_blurr_tagline: 'Redact sensitive data without it leaving your machine.',
            tool_blurr_text: "Most data leaks aren't hacks. They happen when someone uploads a screenshot with emails or user IDs to the first \"blur online\" site they find. Blurr Tool runs 100% in your browser. Drop an image or a PDF, redact the sensitive bits and download. Zero uploads, zero tracking, zero fine print.",
            tool_chip_local: '100% local',
            tool_chip_formats: 'Images + PDF',
            tool_chip_modes: 'Pixelate or Blur',
            tool_chip_os: 'Open source',
            tool_chip_notrack: 'No tracking',
            tool_utm_tagline: 'Build consistent UTM URLs and validate the ones you already have.',
            tool_utm_text: 'Form with channel templates, live preview and validation that catches missing params, spaces, casing and out-of-convention values. Bulk mode generates many URLs at once from CSV. Local history and zero uploads.',
            tool_utm_chip_combo: 'Builder + Validator',
            tool_utm_chip_templates: 'Channel templates',
            tool_utm_chip_bulk: 'Bulk mode',

            lp_back: 'Back to home',




            contact_tag: 'Contact',
            contact_title: 'Get in touch',
            form_name: 'Name',
            form_company: 'Company',
            form_optional: '(optional)',
            form_email: 'Email',
            form_need_5: 'Something else',
            form_send: 'Send message',
            form_legal: 'Your details are used only to reply to you. No lists, no third parties.',
            form_sending: 'Sending...',
            form_ok: 'Message sent. I will reply as soon as I read it.',
            form_err: 'It could not be sent. Write to alpcmalaga@gmail.com and we will sort it out.',
            form_err_campos: 'Check the highlighted fields before sending.',
            form_err_captcha: 'I could not verify you are not a robot. Try again, and if it keeps failing write to alpcmalaga@gmail.com.',
            form_err_frecuencia: 'Too many submissions in a row. Wait a minute and try again.',
            form_mailto: 'Your email app opens with the message ready. Hit send and it reaches me.',
            contact_cv: 'CV as PDF',
            contact_reply: 'I usually reply within the day.',

            footer_cookies: 'Cookie preferences',

            consent_title: 'Cookies',
            consent_text: 'Alright, the same old song about cookies and consent. Sorry, I am an Analytics Engineer and I need everything measured and under control.',
            consent_accept: 'Accept',
            consent_reject: 'Reject',

            nf_title: 'No data here',
            nf_text: 'This page does not exist. Or it did and no longer does, which for you amounts to the same thing. Head back to the start, there is actually something there.',
            nf_back: 'Back to home',

            // Home, personal brand mode (23 Oct 2026)
            m_title: 'Antonio Luis Pérez | Analytics Engineer',
            m_sub: 'Creator of Analytics Copilot, a free extension to audit GA4, GTM and Consent Mode.',
            m_tags_aria: 'What I measure',
            m_follow: 'Follow me on LinkedIn ↗',
            m_try_copilot: 'Try Analytics Copilot →',
            m_posts_tag: 'On LinkedIn',
            m_posts_title: 'What I post about',
            m_posts_1a: 'Real tracking issues',
            m_posts_1b: ', diagnosed step by step.',
            m_posts_2: 'The tools I build.',
            m_posts_3: "Web measurement news as soon as it's out.",
            m_posts_4: "How to learn measurement fast if you're just getting started.",
            m_tools_title: "What I've built",
            m_ac_meta: 'Free, open-source Chrome extension',
            m_ac_text: 'It audits GA4, GTM, Google Ads and Consent Mode from the browser, without opening the Network tab. It runs locally and sends no data anywhere.',
            m_note: 'it replaced all my other extensions',
            m_ac_install: 'Add to Chrome ↗',
            m_ac_more: 'See the extension →',
            m_rm_meta: 'Personal project',
            m_rm_text: 'My lab for web analytics with no cookies and no consent banner. It measures this very site.',
            m_tools_all: 'All the tools →',
            m_blog_title: 'Measurement guides',
            m_blog_lead: 'In Spanish, for now.',
            m_blog_all: 'The whole blog →',
            m_about_cv: 'Full CV and career →',
            m_ct_title: 'Get in touch',
            m_ct_lead: 'For talks, podcasts or collaborations.',
            m_ct_place: 'Málaga, Spain',
            m_form_topic: "What's it about?",
            m_form_talk: 'A talk or a podcast',
            m_form_collab: 'A collaboration',
            m_form_copilot: 'Analytics Copilot',
            m_form_msg: 'Tell me more',
            m_lead_a: 'At Product Hackers. ',
            m_lead_b1: '',
            m_lead_b2: '+ websites tracked',
            m_cinta: 'Tools I work with',
            m_lead_c: ' throughout my career.',
            m_posts_note: 'with screenshots and no client data',
            m_game_tag: 'Sample diagnosis',
            m_game_title: 'Can you spot the bug just by looking at a chart?',
            m_game_lead: 'Daily GA4 sessions for a made-up online store. Something broke and never came back. Click the day it started.',
            m_game_note: 'click where it broke',
            m_game_reveal: 'Show the answer',
            m_game_aria: 'Daily sessions chart. Move through the days with the arrow keys and pick one with Enter.',
            m_game_nojs: 'The chart needs JavaScript.',
            m_ac_meta_a: 'Chrome extension, ',
            m_ac_meta_b: 'free and open source',
            m_blog_note: 'start with the GA4 one',
            m_about_title_a: 'From junior to leading a measurement team in ',
            m_about_title_b: 'under two years',
            m_about_lead: 'I came from marketing and stayed for the data.',
            m_tl1_date: 'Aug 2024',
            m_tl1_role: 'Junior Digital Analyst',
            m_tl2_date: 'Apr 2025',
            m_tl2_role: 'Web & Data Analyst at Paraty Tech',
            m_tl2_sub: 'Automated dashboards rolled out to 100+ clients',
            m_tl3_date: 'May 2026',
            m_tl3_role: 'Web Analytics Team Lead',
            m_tl3_sub: 'A team of 3 and 1,000+ hotel websites',
            m_tl4_date: 'Nov 2026',
            m_tl4_role: 'Analytics Engineer at Product Hackers',
            m_tl_note: 'and this is just the start',

            // Tools page (/herramientas/)
            t_title: 'Web analytics tools | Antonio Luis Pérez',
            t_h1: "Web analytics tools I've built",
            t_lead: 'I built them because I needed them to audit and measure websites. Almost all of them are free and run locally.',
            t_prod_tag: 'The ones I use most',
            t_prod_title: 'An extension and a lab',
            t_rm_text: "It measures visits, sources, campaigns and sales without identifying anyone, so the site using it doesn't need a cookie banner. It runs on Cloudflare and measures this very page.",
            t_rm_cta: 'See Roometrics ↗',
            t_rm_tag: 'My lab for web analytics with no cookies and no consent banner.',
            t_ac_tag: 'QA for GA4, GTM, Google Ads and Consent Mode from Chrome.',
            t_ac_text: 'Ten tools in the popup, the DevTools panel or docked to the right of the browser, without opening the Network tab. The purchase journey across GA4, Google Ads and Meta, Consent Mode, the live dataLayer and annotated full-page screenshots. All local.',
            t_free_tag: 'Free utilities',
            t_free_title: 'Ready to use',
            t_utm_tag: 'Build and validate UTM URLs, also in bulk from a CSV.',
            t_blurr_tag: 'Redact sensitive data in images and PDFs without uploading anything.',
            t_free_meta: 'Free web app, 100% local',
            t_ag_tag: 'AI agents',
            t_ag_title: 'Under construction',
            t_ag_lead: "I'm turning the agents I use to audit GTM and GA4, test tracking in the browser and analyse BigQuery data into tools. I'll show them on LinkedIn as they get ready.",

            thankyou_title: 'Thanks for downloading my CV!',
            thankyou_sub: 'Your download should start automatically. While you wait, take a look at the rest of the site.',
            thankyou_cta: 'Back to home',
            thankyou_retry: "Download didn't start? Click here."
        }
    };

    /* ---------- Language ---------- */
    const STORAGE_KEY = 'alpc_lang';
    const supportedLangs = Object.keys(I18N);

    // Los rastreadores anuncian navigator.language en inglés. Sin este guard,
    // Googlebot renderiza el JS, ve la web traducida al inglés e indexa esa
    // versión, aunque el HTML servido esté en español y así lo declare <html
    // lang="es">. Para bots respetamos siempre el idioma del documento.
    const isCrawler = () => /bot|crawler|spider|crawling|lighthouse|headlesschrome|slurp|bingpreview|facebookexternalhit|embedly|quora link preview|whatsapp|telegrambot|linkedinbot|twitterbot|discordbot|applebot|petalbot|yandex|duckduckbot|baiduspider/i
        .test(navigator.userAgent || '');

    const detectLang = () => {
        let stored = null;
        try {
            stored = localStorage.getItem(STORAGE_KEY);
        } catch (e) { /* localStorage no disponible */ }
        if (stored && supportedLangs.includes(stored)) return stored;
        if (isCrawler()) return 'es';
        const browser = (navigator.language || 'es').slice(0, 2).toLowerCase();
        return supportedLangs.includes(browser) ? browser : 'en';
    };

    /* ---------- Medición ---------- */
    // El texto de la web cambia con el idioma, así que cualquier trigger de GTM
    // basado en el texto del clic se rompe al cambiar de ES a EN. Por eso los
    // eventos se empujan desde el código con nombres estables, no desde GTM.
    const track = (event, params) => {
        try {
            window.dataLayer = window.dataLayer || [];
            window.dataLayer.push(Object.assign({
                event: event,
                site_language: document.documentElement.lang || 'es'
            }, params || {}));
        } catch (e) { /* nunca romper la navegación por medir */ }
    };
    window.alpcTrack = track;

    const applyTranslations = (lang) => {
        const dict = I18N[lang] || I18N.es;
        document.documentElement.lang = lang;

        // Solo las páginas que lo piden traducen el <title>, mediante
        // data-i18n-title en <html>. Así thankyou.html conserva el suyo.
        const titleKey = document.documentElement.getAttribute('data-i18n-title');
        if (titleKey && dict[titleKey] != null) document.title = dict[titleKey];

        document.querySelectorAll('[data-i18n]').forEach((el) => {
            const key = el.getAttribute('data-i18n');
            if (dict[key] != null) el.textContent = dict[key];
        });

        document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
            const pairs = el.getAttribute('data-i18n-attr').split(',');
            pairs.forEach((pair) => {
                const [attr, key] = pair.split(':').map((s) => s && s.trim());
                if (attr && key && dict[key] != null) el.setAttribute(attr, dict[key]);
            });
        });

        // Hay más de un selector de idioma (el de la barra y el del banner de
        // cookies), así que se marcan todos por data-lang en vez de por id.
        document.querySelectorAll('[data-lang]').forEach((btn) => {
            const on = btn.getAttribute('data-lang') === lang;
            btn.classList.toggle('is-active', on);
            btn.setAttribute('aria-pressed', String(on));
        });
    };

    const setLang = (lang) => {
        if (!supportedLangs.includes(lang)) return;
        try {
            localStorage.setItem(STORAGE_KEY, lang);
        } catch (e) { /* localStorage no disponible */ }
        applyTranslations(lang);
    };

    // Expuesto para la página de gracias
    window.setLanguage = setLang;

    /* ---------- Consentimiento ---------- */
    // La preferencia va en cookie, no en localStorage, porque el snippet del
    // <head> la lee antes de que cargue GTM para restaurar la decisión previa,
    // y ahí todavía no se ha ejecutado este fichero.
    const CONSENT_COOKIE = 'alpc_consent';
    const CONSENT_DAYS = 180;

    const readConsent = () => {
        const m = document.cookie.match(/(?:^|;\s*)alpc_consent=([^;]*)/);
        return m ? decodeURIComponent(m[1]) : null;
    };

    const writeConsent = (value) => {
        const d = new Date();
        d.setTime(d.getTime() + CONSENT_DAYS * 86400000);
        document.cookie = CONSENT_COOKIE + '=' + encodeURIComponent(value) +
            '; expires=' + d.toUTCString() +
            '; path=/; SameSite=Lax' +
            (location.protocol === 'https:' ? '; Secure' : '');
    };

    const initConsent = () => {
        const box = document.getElementById('consent');
        if (!box) return;

        // Sin GTM en la página no hay nada que consentir (por ejemplo el 404).
        if (typeof window.gtag !== 'function') return;

        const accept = document.getElementById('consent-accept');
        const reject = document.getElementById('consent-reject');
        if (!accept || !reject) return;

        // Se calcula al vuelo porque dentro del diálogo también viven los dos
        // botones de idioma, y todos tienen que entrar en la trampa de foco.
        const focusables = () => Array.prototype.slice.call(box.querySelectorAll('button'));
        let lastFocus = null;

        const onKeydown = (e) => {
            if (e.key !== 'Tab') return;
            // Encierra el foco dentro del diálogo: sin decisión no se puede
            // tabular hasta el contenido de debajo.
            e.preventDefault();
            const f = focusables();
            if (!f.length) return;
            const i = f.indexOf(document.activeElement);
            const next = e.shiftKey
                ? (i <= 0 ? f.length - 1 : i - 1)
                : (i === f.length - 1 ? 0 : i + 1);
            f[next].focus();
        };

        const close = (state) => {
            writeConsent(state);
            const granted = state === 'granted';
            window.gtag('consent', 'update', {
                ad_storage: granted ? 'granted' : 'denied',
                ad_user_data: granted ? 'granted' : 'denied',
                ad_personalization: granted ? 'granted' : 'denied',
                analytics_storage: granted ? 'granted' : 'denied'
            });
            track('consent_decision', { consent_state: state });

            box.hidden = true;
            document.body.classList.remove('consent-open');
            document.removeEventListener('keydown', onKeydown, true);
            if (lastFocus && lastFocus.focus) lastFocus.focus();
        };

        const open = () => {
            lastFocus = document.activeElement;
            box.hidden = false;
            document.body.classList.add('consent-open');
            document.addEventListener('keydown', onKeydown, true);
            // Se enfoca el diálogo, no "Aceptar": enfocar un botón le dibuja
            // el anillo de foco y lo haría parecer el destacado, que es justo
            // lo que no puede pasar aquí.
            box.focus();
        };

        accept.addEventListener('click', () => close('granted'));
        reject.addEventListener('click', () => close('denied'));

        // Cambiar de opinión tiene que ser tan fácil como consentir, así que
        // cualquier elemento con data-consent-reopen vuelve a abrir el panel.
        // Se engancha ANTES de comprobar la cookie: quien ya decidió es
        // precisamente quien necesita el enlace.
        document.querySelectorAll('[data-consent-reopen]').forEach((el) => {
            el.addEventListener('click', (e) => {
                e.preventDefault();
                open();
            });
        });

        // A los rastreadores no se les tapa el contenido con un overlay: no
        // guardan cookies, no deciden nada, y Google no tiene por qué ver la
        // página con un interstitial encima.
        if (isCrawler()) return;

        // Ya decidió antes: el <head> restauró la decisión, no molestamos.
        if (readConsent()) return;

        open();
    };

    /* ---------- Eventos de interacción ---------- */
    const initTracking = () => {
        // Clics marcados a mano con data-track (CV, contacto, Roometrics...)
        document.querySelectorAll('[data-track]').forEach((el) => {
            el.addEventListener('click', () => {
                track(el.getAttribute('data-track'), {
                    link_location: el.getAttribute('data-track-location') || 'unknown',
                    link_url: el.getAttribute('href') || ''
                });
            });
        });

        // Salidas hacia dominios externos, incluidos mis propios productos
        document.querySelectorAll('a[target="_blank"][href^="http"]').forEach((el) => {
            if (el.hasAttribute('data-track')) return;
            let host = '';
            try { host = new URL(el.href).hostname.replace(/^www\./, ''); } catch (e) { return; }
            el.addEventListener('click', () => {
                track('outbound_click', { link_domain: host, link_url: el.href });
            });
        });

        // Profundidad de lectura por secciones, una vez por sección y visita
        if ('IntersectionObserver' in window) {
            const seen = new Set();
            const io = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    const id = entry.target.id;
                    if (entry.isIntersecting && id && !seen.has(id)) {
                        seen.add(id);
                        track('section_viewed', { section_id: id });
                        io.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.4 });
            document.querySelectorAll('main section[id]').forEach((s) => io.observe(s));
        }
    };

    /* ---------- Altura real de la barra superior ---------- */
    // El hero se dimensiona restando la barra a la altura de pantalla, pero esa
    // barra no mide siempre igual: en móvil el menú salta de línea y pasa de
    // 74px a 144px. Con un número fijo, los tres caminos se salían del primer
    // pantallazo justo en las pantallas donde más importa.
    const initTopbarHeight = () => {
        const bar = document.querySelector('.topbar');
        if (!bar) return;

        const medir = () => {
            const alto = Math.round(bar.getBoundingClientRect().height);
            if (alto > 0) document.documentElement.style.setProperty('--topbar-h', alto + 'px');
        };

        medir();
        if ('ResizeObserver' in window) new ResizeObserver(medir).observe(bar);
        else window.addEventListener('resize', medir, { passive: true });
    };

    /* ---------- Aparicion al entrar en pantalla ---------- */
    // El sistema de la web de José Siles (GSAP + ScrollTrigger) hecho a mano:
    // cada bloque sube 40 px y aparece con la curva power3.out, que esta en
    // el CSS. Las listas con data-reveal="stagger" entran hijo a hijo, 80 ms
    // entre uno y otro. Con el mismo vistazo se pasa el fosforito (mark) y se
    // escriben las notas a mano (.note).
    //
    // Antes habia una red de seguridad que a los 3 s lo mostraba todo: hacia
    // que nada de lo que estaba por debajo llegara a animarse al bajar.
    const initReveal = () => {
        document.querySelectorAll('[data-reveal="stagger"]').forEach((lista) => {
            Array.from(lista.children).forEach((hijo, i) => {
                hijo.classList.add('reveal');
                hijo.style.setProperty('--d', `${Math.min(i, 8) * 80}ms`);
            });
        });

        const els = document.querySelectorAll('.reveal, mark, .note');
        if (!els.length) return;
        const ver = (el) => el.classList.add('is-visible', 'is-on');

        if (!('IntersectionObserver' in window) ||
            window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            els.forEach(ver);
            return;
        }

        // Las notas empiezan recortadas del todo y el navegador cuenta ese
        // recorte: nunca estarian "en pantalla". Se vigila a su contenedor.
        const vigilados = new Map();
        els.forEach((el) => {
            const objetivo = el.matches('.note') ? el.parentElement : el;
            if (!vigilados.has(objetivo)) vigilados.set(objetivo, []);
            vigilados.get(objetivo).push(el);
        });

        const io = new IntersectionObserver((entries) => {
            entries.forEach((e) => {
                if (!e.isIntersecting) return;
                vigilados.get(e.target).forEach(ver);
                io.unobserve(e.target); // una vez visto, no se vuelve a esconder
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

        vigilados.forEach((_, objetivo) => io.observe(objetivo));
    };

    /* ---------- Rotacion de logos de clientes ---------- */
    // Se ven 4 logos; cada pocos segundos los 4 se funden a la vez y entran
    // los 4 siguientes, en ventana circular sobre la lista completa. Sin JS
    // o con movimiento reducido se muestra la parrilla entera, quieta.
    const initClients = () => {
        const grid = document.getElementById('clients-grid');
        if (!grid) return;

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const items = Array.prototype.slice.call(grid.children);
        const GROUP = 4;
        if (items.length <= GROUP) return;

        let start = 0;
        const show = () => {
            items.forEach((li, i) => {
                const offset = (i - start + items.length) % items.length;
                li.hidden = offset >= GROUP;
            });
        };
        show();

        // Solo rota cuando la franja esta en pantalla y la pestaña activa
        let onScreen = true;
        if ('IntersectionObserver' in window) {
            onScreen = false;
            const io = new IntersectionObserver((entries) => {
                entries.forEach((e) => { onScreen = e.isIntersecting; });
            }, { threshold: 0.2 });
            io.observe(grid);
        }

        const FADE_MS = 340;
        window.setInterval(() => {
            if (!onScreen || document.hidden) return;
            grid.classList.add('is-out');
            window.setTimeout(() => {
                start = (start + GROUP) % items.length;
                show();
                grid.classList.remove('is-out');
            }, FADE_MS);
        }, 4500);
    };

    /* ---------- Rotacion de reseñas ---------- */
    // Una cita visible cada vez; el resto espera su turno y entran en fundido
    // sobre un escenario de altura fija. Con movimiento reducido se queda la
    // primera; sin JS el CSS las apila todas y no se pierde ninguna.
    const initQuotes = () => {
        const stage = document.getElementById('quotes-stage');
        if (!stage) return;

        const quotes = Array.prototype.slice.call(stage.children);
        if (quotes.length < 2) return;

        quotes[0].classList.add('is-current');

        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            quotes.slice(1).forEach((q) => { q.hidden = true; });
            return;
        }

        let onScreen = true;
        if ('IntersectionObserver' in window) {
            onScreen = false;
            const io = new IntersectionObserver((entries) => {
                entries.forEach((e) => { onScreen = e.isIntersecting; });
            }, { threshold: 0.3 });
            io.observe(stage);
        }

        let i = 0;
        window.setInterval(() => {
            if (!onScreen || document.hidden) return;
            quotes[i].classList.remove('is-current');
            i = (i + 1) % quotes.length;
            quotes[i].classList.add('is-current');
        }, 6500);
    };

    /* ---------- Contadores ---------- */
    // Las cifras suben desde cero al entrar en pantalla, una sola vez.
    // El separador de miles se pone en el idioma activo, asi que 1300
    // se lee 1.300 en español y 1,300 en ingles.
    const initCounters = () => {
        const nums = document.querySelectorAll('[data-count]');
        if (!nums.length) return;

        // useGrouping 'always': en español el punto de los miles no sale
        // por defecto hasta las cinco cifras, y 1000 se leia 1000
        const formatear = (n) => n.toLocaleString(document.documentElement.lang || 'es', { useGrouping: 'always' });
        const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        // Se mide el ancho del valor final y se reserva antes de contar: si no,
        // pasar de 0 a 1.202 ensancha el contador y empuja a sus vecinos.
        const reservarAncho = (el, fin) => {
            const previo = el.textContent;
            el.textContent = formatear(fin);
            const ancho = el.getBoundingClientRect().width;
            el.textContent = previo;
            if (ancho > 0) el.style.minWidth = Math.ceil(ancho) + 'px';
        };

        const contar = (el) => {
            const fin = parseInt(el.getAttribute('data-count'), 10) || 0;
            reservarAncho(el, fin);
            if (reduce) { el.textContent = formatear(fin); return; }

            const DUR = 1500;
            let t0 = null;
            const paso = (t) => {
                if (!t0) t0 = t;
                let p = Math.min(1, (t - t0) / DUR);
                p = 1 - Math.pow(1 - p, 3);   // frena al final, como un cuentakilometros
                el.textContent = formatear(Math.round(fin * p));
                if (p < 1) requestAnimationFrame(paso);
            };
            requestAnimationFrame(paso);
        };

        if (!('IntersectionObserver' in window)) {
            nums.forEach(contar);
            return;
        }

        const io = new IntersectionObserver((entries) => {
            entries.forEach((e) => {
                if (!e.isIntersecting) return;
                contar(e.target);
                io.unobserve(e.target);
            });
        }, { threshold: 0.4 });
        nums.forEach((el) => io.observe(el));
    };

    /* ---------- Cabecera pegada ---------- */
    // Marca la barra en cuanto la pagina se despega del principio. Un
    // centinela invisible en lo alto evita escuchar el scroll en cada
    // fotograma, que es lo que suele volver pesada esta pieza.
    const initStickyBar = () => {
        const bar = document.querySelector('.topbar');
        if (!bar || !('IntersectionObserver' in window)) return;

        const centinela = document.createElement('div');
        centinela.setAttribute('aria-hidden', 'true');
        centinela.style.cssText = 'position:absolute;top:0;left:0;width:1px;height:1px';
        document.body.insertBefore(centinela, document.body.firstChild);

        new IntersectionObserver(([e]) => {
            bar.classList.toggle('is-stuck', !e.isIntersecting);
        }, { threshold: 0 }).observe(centinela);
    };

    /* ---------- Menu movil ---------- */
    // Sandwich + panel lateral. Solo opera en movil: en escritorio el burger
    // esta oculto por CSS y no hay forma de abrirlo.
    const initMenu = () => {
        const burger = document.querySelector('.topbar__burger');
        const drawer = document.getElementById('mobile-menu');
        if (!burger || !drawer) return;

        let abierto = false;

        const abrir = () => {
            abierto = true;
            drawer.hidden = false;
            // El estado inicial (panel fuera) tiene que pintarse antes de
            // añadir is-open, o la transicion de entrada no se ve.
            window.requestAnimationFrame(() => drawer.classList.add('is-open'));
            burger.classList.add('is-open');
            burger.setAttribute('aria-expanded', 'true');
            document.body.classList.add('menu-open');
        };

        const cerrar = () => {
            abierto = false;
            drawer.classList.remove('is-open');
            burger.classList.remove('is-open');
            burger.setAttribute('aria-expanded', 'false');
            document.body.classList.remove('menu-open');
            // Se esconde cuando acaba la transicion de salida
            window.setTimeout(() => { if (!abierto) drawer.hidden = true; }, 300);
        };

        burger.addEventListener('click', () => (abierto ? cerrar() : abrir()));

        // Tocar el fondo oscuro (fuera del panel) cierra
        drawer.addEventListener('click', (e) => { if (e.target === drawer) cerrar(); });

        // Navegar a una seccion tambien cierra
        drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', cerrar));

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && abierto) cerrar();
        });
    };

    /* ---------- Formulario de contacto ---------- */
    // El envío lo atiende una Pages Function de Cloudflare, el fichero
    // functions/api/contacto.js de este mismo repositorio. La clave del
    // servicio de correo vive como secreto en Cloudflare y nunca baja al
    // navegador.
    //
    // Si la ruta no responde, y eso pasa en cualquier alojamiento que no
    // ejecute funciones, el formulario no se queda muerto: compone el correo
    // y abre el cliente de email del visitante.
    const FORM_ENDPOINT = '/api/contacto';
    const FORM_EMAIL = 'alpcmalaga@gmail.com';

    // Turnstile, el captcha de Cloudflare. Esta es la clave PUBLICA (site
    // key); la secreta vive en el Worker como TURNSTILE_SECRET. Vacia = no se
    // carga nada y el servidor no exige token. Las dos claves van juntas: con
    // el secreto puesto y esta vacia, ningun envio real pasaria.
    //
    // Se carga solo cuando el visitante empieza a tocar el formulario, no al
    // abrir la pagina: asi el 99% de las visitas no descarga un script de
    // terceros que no necesita. Modo "interaction-only": invisible salvo que
    // Cloudflare dude, y entonces pide un clic, nunca semaforos ni bicicletas.
    const TURNSTILE_SITEKEY = '0x4AAAAAAEVpcfMMt9LZepKI';
    const TURNSTILE_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

    const initContactForm = () => {
        const form = document.getElementById('contact-form');
        if (!form) return;

        const boton = form.querySelector('.form__send');
        const aviso = form.querySelector('.form__status');
        let empezado = false;

        const decir = (clave, estado) => {
            const dict = I18N[document.documentElement.lang] || I18N.es;
            aviso.textContent = dict[clave] || '';
            aviso.className = 'form__status' + (estado ? ' ' + estado : '');
        };

        // Cuanta gente empieza a escribir y no llega a enviar
        form.addEventListener('input', () => {
            if (empezado) return;
            empezado = true;
            track('form_start', { form_id: 'contacto' });
        });

        // Quien pulsa "Formación" o el plan de una landing no deberia tener
        // que volver a decir que necesita: el enlace deja puesto el desplegable
        document.querySelectorAll('[data-need]').forEach((el) => {
            el.addEventListener('click', () => {
                const sel = document.getElementById('f-asunto');
                if (sel) sel.value = el.getAttribute('data-need');
            });
        });

        /* ---- Turnstile ---- */
        const hueco = form.querySelector('.form__turnstile');
        let widget = null;          // id que devuelve turnstile.render
        let cargando = false;

        const pintarTurnstile = () => {
            if (widget !== null || !window.turnstile || !hueco) return;
            widget = window.turnstile.render(hueco, {
                sitekey: TURNSTILE_SITEKEY,
                theme: 'dark',
                language: document.documentElement.lang || 'es',
                appearance: 'interaction-only',
                'response-field-name': 'cf-turnstile-response'
            });
        };

        const cargarTurnstile = () => {
            if (!TURNSTILE_SITEKEY || cargando) return;
            cargando = true;
            if (window.turnstile) { pintarTurnstile(); return; }
            const s = document.createElement('script');
            s.src = TURNSTILE_SRC;
            s.async = true;
            s.onload = pintarTurnstile;
            document.head.appendChild(s);
        };

        // Al primer contacto con el formulario: foco en un campo o un dedo
        // sobre el, lo que llegue antes
        form.addEventListener('focusin', cargarTurnstile, { once: true });
        form.addEventListener('pointerdown', cargarTurnstile, { once: true });

        // El token tarda un momento en llegar tras pintar el widget. Si
        // alguien rellena y envia mas rapido que eso, se espera un poco en
        // vez de mandar un envio sin token que el servidor va a rechazar.
        const esperarToken = () => new Promise((resolver) => {
            if (!TURNSTILE_SITEKEY || !window.turnstile || widget === null) { resolver(); return; }
            const t0 = Date.now();
            const mirar = () => {
                const tok = window.turnstile.getResponse(widget);
                if (tok || Date.now() - t0 > 6000) { resolver(); return; }
                setTimeout(mirar, 150);
            };
            mirar();
        });

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            form.classList.add('is-checked');

            // Campo trampa relleno: es un bot, se descarta en silencio
            const trampa = form.querySelector('[name="website"]');
            if (trampa && trampa.value) return;

            if (!form.checkValidity()) {
                decir('form_err_campos', 'is-err');
                const fallo = form.querySelector('input:invalid, textarea:invalid');
                if (fallo) fallo.focus();
                return;
            }

            boton.disabled = true;
            decir('form_sending');

            esperarToken().then(() => enviar());
        });

        const enviar = () => {
            const datos = new FormData(form);
            datos.delete('website');
            datos.append('idioma', document.documentElement.lang || 'es');

            track('form_submitted', { form_id: 'contacto', form_subject: datos.get('asunto') });

            const abrirCorreo = () => {
                const cuerpo = [];
                datos.forEach((v, k) => cuerpo.push(k + ': ' + v));
                window.location.href = 'mailto:' + FORM_EMAIL
                    + '?subject=' + encodeURIComponent('Contacto web: ' + datos.get('nombre'))
                    + '&body=' + encodeURIComponent(cuerpo.join('\n'));
                decir('form_mailto', 'is-ok');
            };

            if (!FORM_ENDPOINT) {
                abrirCorreo();
                boton.disabled = false;
                return;
            }

            fetch(FORM_ENDPOINT, {
                method: 'POST',
                body: datos,
                headers: { Accept: 'application/json' }
            }).then((r) => {
                // 404 o 405 significan que la función no está desplegada,
                // no que el envío haya fallado. Ahí sí compensa el plan B.
                if (r.status === 404 || r.status === 405) {
                    abrirCorreo();
                    return;
                }
                // Errores con mensaje propio: el captcha no ha pasado y el
                // freno por frecuencia. Lo demas cae en el generico.
                if (r.status === 400 || r.status === 429) {
                    return r.json().catch(() => ({})).then((d) => {
                        if (d.error === 'captcha') decir('form_err_captcha', 'is-err');
                        else if (d.error === 'frecuencia') decir('form_err_frecuencia', 'is-err');
                        else decir('form_err', 'is-err');
                        if (window.turnstile && widget !== null) window.turnstile.reset(widget);
                    });
                }
                if (!r.ok) throw new Error(r.status);
                form.reset();
                form.classList.remove('is-checked');
                decir('form_ok', 'is-ok');
                // Un segundo envio necesita un token nuevo
                if (window.turnstile && widget !== null) window.turnstile.reset(widget);
            }).catch(() => {
                decir('form_err', 'is-err');
            }).then(() => {
                boton.disabled = false;
            });
        };
    };

    /* ---------- Boot ---------- */
    const boot = () => {
        applyTranslations(detectLang());

        document.querySelectorAll('[data-lang]').forEach((btn) => {
            btn.addEventListener('click', () => {
                const to = btn.getAttribute('data-lang');
                setLang(to);
                track('language_switched', { language_to: to });
            });
        });

        const year = document.getElementById('current-year');
        if (year) year.textContent = new Date().getFullYear();

        initTopbarHeight();
        initStickyBar();
        initMenu();
        initTracking();
        initConsent();
        initReveal();
        initCounters();
        initClients();
        initQuotes();
        initContactForm();
    };

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', boot);
    } else {
        boot();
    }
})();
