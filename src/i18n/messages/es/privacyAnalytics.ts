// §11 "Website analytics" for the privacy policy — wording approved
// 2026-12-01, NOT published: it is included only while
// PRIVACY_ANALYTICS_SECTION (src/lib/analytics.ts) is true, which must happen
// together with Umami actually being enabled. Inline tags <umamiPrivacy>…</umamiPrivacy>
// and <umamiDpa>…</umamiDpa> link to Umami's Privacy Policy and DPA (LegalPage.tsx).
export const analyticsLastUpdated = "Última actualización: 1 de diciembre de 2026";

export const analyticsSection = {
    heading: "11. Analítica del sitio web",
    blocks: [
      { type: "p", text: "Nuestro sitio web (www.mynutririse.com) utiliza Umami Cloud, un servicio de analítica de Umami Software, Inc., para entender cómo usan los visitantes el sitio y qué páginas llevan a las personas a nuestros enlaces de descarga en App Store y Google Play. Esta sección se aplica solo al sitio web, no a la app móvil MyNutriRise." },
      { type: "h3", text: "Cookies" },
      { type: "p", text: "El rastreador de analítica de Umami no utiliza cookies ni almacenamiento del navegador para rastrear a los visitantes." },
      { type: "h3", text: "Información recopilada" },
      { type: "p", text: "Cuando visitas una página, Umami puede tratar la siguiente información de uso y técnica:" },
      {
        type: "ul",
        items: [
          "La dirección de la página, incluidos los parámetros de consulta, y el título de la página.",
          "El sitio web que te remitió, cuando esté disponible.",
          "Tu navegador, sistema operativo y tipo de dispositivo.",
          "Las dimensiones de tu pantalla y el idioma del navegador.",
          "Tu ubicación aproximada, como el país y, cuando esté disponible, la región y la ciudad.",
        ],
      },
      { type: "p", text: "Cuando haces clic en un botón de App Store o Google Play, también registramos:" },
      {
        type: "ul",
        items: [
          "Que se hizo clic en un botón de descarga.",
          "La tienda de destino o la página de elección de tienda.",
          "El idioma de la página.",
          "La posición del botón en la página, como el encabezado, el banner principal o el pie de página.",
        ],
      },
      { type: "p", text: "Un clic registrado solo indica que se pulsó el botón. No nos dice si descargaste o instalaste la app." },
      { type: "h3", text: "Direcciones IP e identificación de visitantes" },
      { type: "p", text: "Umami trata tu dirección IP al gestionar las solicitudes de analítica. Utiliza la dirección IP, la información del navegador y un valor técnico rotatorio para generar un identificador de sesión anónimo y, cuando corresponda, estimar tu ubicación aproximada. Esto permite contar las visitas al sitio sin usar cookies." },
      { type: "p", text: "La dirección IP no se almacena como campo en los registros de analítica estándar de Umami. Sin embargo, Umami y sus proveedores de infraestructura pueden tratar o registrar direcciones IP en registros operativos y de seguridad independientes." },
      { type: "p", text: "El identificador de sesión está diseñado para una analítica anónima, no para identificarte por tu nombre. El valor rotatorio predeterminado de Umami cambia cada mes, y el identificador no garantiza un anonimato absoluto." },
      { type: "p", text: "Para más información, consulta la <umamiPrivacy>Política de privacidad de Umami</umamiPrivacy>." },
      { type: "h3", text: "Cómo usamos la información de analítica" },
      { type: "p", text: "Usamos esta información para entender el tráfico del sitio web, evaluar qué páginas son útiles y medir los clics en nuestros enlaces a las tiendas de apps. No usamos esta analítica del sitio web para crear perfiles publicitarios ni para identificar a los visitantes por su nombre." },
      { type: "h3", text: "Almacenamiento y conservación de los datos" },
      { type: "p", text: "Umami Cloud almacena la analítica del sitio web en la región de datos seleccionada para nuestra cuenta. La región seleccionada se aplica al almacenamiento de la analítica; algunas operaciones del servicio, el tratamiento de seguridad y los registros operativos pueden tener lugar en otros lugares." },
      { type: "p", text: "Con el plan Hobby de Umami Cloud, los datos de analítica se conservan en producción durante seis meses. Los datos eliminados pueden permanecer temporalmente en copias de seguridad según los procedimientos habituales de conservación de copias de seguridad de Umami." },
      { type: "p", text: "Para más información sobre cómo trata Umami los datos, consulta la <umamiPrivacy>Política de privacidad de Umami</umamiPrivacy> y el <umamiDpa>Acuerdo de tratamiento de datos</umamiDpa>." },
    ],
  };
