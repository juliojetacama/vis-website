// Constants and central data for VIS Tecnología & Desarrollo
export interface Solution {
  id: string
  title: string
  iconName: string // Corresponds to key in icon registry
  description: string
  benefits: string[]
  screenshotPlaceholder: string
  image?: string
}

export interface UpcomingFeature {
  id: string
  title: string
  description: string
  iconName: string
}

export interface CompanyValue {
  title: string
  description: string
  iconName: string
}

export interface FAQItem {
  question: string
  answer: string
}

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  content: string[]
  category: string
  date: string
  readTime: string
  image: string
  author: {
    name: string
    role: string
    avatar: string
  }
}

export const CONTACT_INFO = {
  phone: '+593 99 224 4796',
  phoneFormatted: '099 224 4796',
  whatsappUrl: 'https://wa.me/593992244796?text=Hola,%20me%20gustaría%20solicitar%20una%20demostración%20del%20sistema%20VIS.',
  email: 'julio080691@hotmail.com',
  address: 'Parroquia Eugenio Espejo, Comunidad de Chuchuqui, a dos casas del tanque de agua',
  city: 'Otavalo, Ecuador',
  googleMapsEmbed: 'https://maps.google.com/maps?q=0.2035921,-78.2504488&z=14&t=k&output=embed',
  facebook: 'https://facebook.com/vistecnologia',
  linkedin: 'https://linkedin.com/company/vistecnologia',
  twitter: 'https://twitter.com/vistecnologia',
  instagram: 'https://instagram.com/vistecnologia'
}

export const COMPANY_VALUES: CompanyValue[] = [
  {
    title: 'Innovación Agrícola',
    description: 'Desarrollamos soluciones avanzadas integrando IA y automatización específicamente adaptadas a los flujos del agro.',
    iconName: 'CpuChipIcon'
  },
  {
    title: 'Confianza y Solidez',
    description: 'Aseguramos la trazabilidad y resguardo de la información crítica de exportación, siendo socios de confianza de las fincas.',
    iconName: 'ShieldCheckIcon'
  },
  {
    title: 'Cercanía y Acompañamiento',
    description: 'Realizamos visitas técnicas y capacitaciones para garantizar una implementación exitosa en el campo.',
    iconName: 'UserGroupIcon'
  },
  {
    title: 'Eficiencia y Rentabilidad',
    description: 'Optimizamos el consumo de recursos y evitamos pérdidas en postcosecha, impulsando un crecimiento rentable.',
    iconName: 'ArrowTrendingUpIcon'
  }
]

export const SOLUTIONS: Solution[] = [
  {
    id: 'ventas-exportacion',
    title: 'Ventas de exportación',
    iconName: 'GlobeAltIcon',
    description: 'Gestión completa de pedidos internacionales, consolidación de carga, precios por cliente y facturas proforma automáticas.',
    benefits: [
      'Automatización de proformas multilenguaje y multimoneda.',
      'Control en tiempo real de cupos y disponibilidad de tallos por variedad.',
      'Generación de documentos de exportación en segundos.'
    ],
    screenshotPlaceholder: 'Dashboard de Ventas de Exportación que muestra despachos diarios y estado de envíos.'
  },
  {
    id: 'compras',
    title: 'Compras y Proveedores',
    iconName: 'ShoppingBagIcon',
    description: 'Control de insumos agrícolas, fertilizantes y material de empaque con cotizaciones y flujos de aprobación.',
    benefits: [
      'Histórico de precios por proveedor y alertas de desvíos.',
      'Flujo de aprobación digital para órdenes de compra.',
      'Integración directa con el SRI para validación de facturas.'
    ],
    screenshotPlaceholder: 'Gestor de Compras y control de cotizaciones recibidas.'
  },
  {
    id: 'produccion',
    title: 'Producción Florícola',
    iconName: 'SparklesIcon',
    description: 'Monitoreo de siembras, curvas de producción, proyección de cosechas por bloque y control de plagas.',
    benefits: [
      'Proyección matemática de picos de producción (San Valentín, Día de las Madres).',
      'Registro de labores culturales y aplicaciones fitosanitarias.',
      'Histórico de productividad de tallos por metro cuadrado.'
    ],
    screenshotPlaceholder: 'Panel de control de producción con curvas de cosecha y rendimiento por variedad.',
    image: '/rosa-rosada.jpg'
  },
  {
    id: 'postcosecha',
    title: 'Postcosecha y Clasificación',
    iconName: 'CheckBadgeIcon',
    description: 'Control de entrada de flor en verde, clasificación por grados/longitud, armado de bonches y control de calidad.',
    benefits: [
      'Registro rápido en pantallas táctiles adaptadas al operario.',
      'Control de mermas y causas de rechazo en mesa de clasificación.',
      'Etiquetado inteligente con código de barras en el armado de cajas.'
    ],
    screenshotPlaceholder: 'Terminal táctil de postcosecha para operarios con conteo de bonches.',
    image: '/postcosecha-galpon.jpg'
  },
  {
    id: 'bodega-inventarios',
    title: 'Bodega e Inventarios',
    iconName: 'BuildingOfficeIcon',
    description: 'Control de stock físico de cartones, capuchones, ligas, agroquímicos y fertilizantes con alertas de stock mínimo.',
    benefits: [
      'Valoración de inventario en tiempo real (FIFO/LIFO).',
      'Lectura por código de barras o QR para ingresos y egresos.',
      'Alertas de caducidad para productos químicos.'
    ],
    screenshotPlaceholder: 'Inventario en tiempo real con niveles de stock y alertas automáticas.'
  },
  {
    id: 'consumo-materiales',
    title: 'Consumo de materiales',
    iconName: 'ClipboardDocumentCheckIcon',
    description: 'Asignación automática y costo de materiales consumidos por bonche, caja o bloque productivo.',
    benefits: [
      'Costeo exacto del empaque de exportación.',
      'Detección de sobreconsumos o desperdicios de material en postcosecha.',
      'Descarga automática de stock al confirmar el empaque.'
    ],
    screenshotPlaceholder: 'Reporte de rendimiento de materiales y costos asociados por despacho.',
    image: '/empaque-nycol.jpg'
  },
  {
    id: 'gestion-herramientas',
    title: 'Gestión de herramientas y préstamos',
    iconName: 'WrenchScrewdriverIcon',
    description: 'Control de entrega, estado y devolución de tijeras de podar, mochilas de fumigación y equipos de protección.',
    benefits: [
      'Registro de responsables con firma digital o huella/tarjeta RFID.',
      'Historial de mantenimiento preventivo y calibración de equipos.',
      'Reducción de pérdidas de herramientas del 40%.'
    ],
    screenshotPlaceholder: 'Módulo de préstamos activos y alertas de herramientas no devueltas.'
  },
  {
    id: 'trazabilidad',
    title: 'Trazabilidad total',
    iconName: 'QrCodeIcon',
    description: 'Rastreo del trayecto de cada caja de flores, desde el bloque de siembra hasta el cliente final en el extranjero.',
    benefits: [
      'Garantía de calidad para certificaciones internacionales (BASC, Flor Ecuador).',
      'Identificación del operario clasificador ante reclamos del cliente.',
      'Auditorías rápidas ante reclamos de cadena de frío.'
    ],
    screenshotPlaceholder: 'Diagrama interactivo del origen de una caja de exportación hasta el bloque de siembra.',
    image: '/postcosecha-jessant.jpg'
  },
  {
    id: 'reportes-gerenciales',
    title: 'Reportes gerenciales',
    iconName: 'DocumentTextIcon',
    description: 'Informes detallados de costos por tallo exportado, utilidad neta por variedad y rentabilidad global de la finca.',
    benefits: [
      'Cálculo automático de costo unitario por tallo producido vs. tallo vendido.',
      'Reportes listos para exportar a PDF y Excel en un solo clic.',
      'Reportes financieros consolidados de la operación agrícola.'
    ],
    screenshotPlaceholder: 'Reporte consolidado anual con indicadores clave de rentabilidad.'
  },
  {
    id: 'dashboards',
    title: 'Dashboards en tiempo real',
    iconName: 'PresentationChartLineIcon',
    description: 'Visualización gráfica de los principales KPIs del negocio para la toma de decisiones rápidas desde cualquier dispositivo.',
    benefits: [
      'Indicadores visuales intuitivos tipo semáforo.',
      'Sincronización en tiempo real con las básculas y terminales táctiles.',
      'Acceso móvil optimizado para gerentes en el campo.'
    ],
    screenshotPlaceholder: 'Dashboard analítico con gráficos interactivos y métricas de rendimiento.'
  },
  {
    id: 'inteligencia-artificial',
    title: 'Inteligencia Artificial',
    iconName: 'BoltIcon',
    description: 'Modelos predictivos que analizan el clima y datos históricos para prever la producción exacta en fechas críticas.',
    benefits: [
      'Predicción del pico de floración con margen de error menor al 8%.',
      'Optimización de la planificación logística de vuelos.',
      'Detección predictiva de anomalías en consumo de agua y nutrientes.'
    ],
    screenshotPlaceholder: 'Módulo de IA proyectando las curvas de producción para San Valentín.'
  },
  {
    id: 'chat-empresarial-ia',
    title: 'Chat empresarial con IA',
    iconName: 'ChatBubbleLeftRightIcon',
    description: 'Un asistente virtual inteligente que responde preguntas sobre stock, ventas diarias y rendimiento de la finca usando lenguaje natural.',
    benefits: [
      'Acceso inmediato a datos sin tener que generar reportes manuales.',
      'Consultas directas desde WhatsApp o web (ej. "¿Cuánto cartón nos queda en bodega?").',
      'Integración segura y privada con los datos de tu empresa.'
    ],
    screenshotPlaceholder: 'Interfaz de chat interactiva con respuestas inteligentes basadas en la base de datos.'
  },
  {
    id: 'automatizacion-procesos',
    title: 'Automatización de procesos',
    iconName: 'ArrowPathIcon',
    description: 'Flujos automáticos que notifican cierres de ventas, liberaciones de aduana y reabastecimiento de bodegas.',
    benefits: [
      'Alertas push automáticas a supervisores por WhatsApp o correo.',
      'Sincronización automatizada de inventarios entre bodegas físicas.',
      'Eliminación de tareas repetitivas de ingreso de datos.'
    ],
    screenshotPlaceholder: 'Constructor visual de flujos de trabajo automatizados para notificaciones.'
  },
  {
    id: 'gestion-usuarios',
    title: 'Gestión de usuarios y permisos',
    iconName: 'LockClosedIcon',
    description: 'Administración de roles específicos para directores, jefes de postcosecha, operarios de campo y auditores.',
    benefits: [
      'Seguridad de la información con perfiles de acceso detallados.',
      'Registro de auditoría (logs) de todas las operaciones del sistema.',
      'Cumplimiento con normas BASC en control de accesos lógicos.'
    ],
    screenshotPlaceholder: 'Administrador de roles y permisos con matriz de control detallada.'
  },
  {
    id: 'integracion-sri',
    title: 'Integración oficial con SRI',
    iconName: 'CreditCardIcon',
    description: 'Facturación electrónica automática, retenciones e ingresos validados directamente con el Servicio de Rentas Internas.',
    benefits: [
      'Emisión y firma electrónica de documentos XML oficial de Ecuador.',
      'Sincronización automática de estados de autorización.',
      'Validación de validez de proveedores en línea.'
    ],
    screenshotPlaceholder: 'Historial de comprobantes electrónicos procesados y autorizados por el SRI.'
  },
  {
    id: 'encuestas-clientes',
    title: 'Encuestas para clientes',
    iconName: 'UserCheckIcon',
    description: 'Medición automática de la satisfacción del cliente final (importadores en destino) sobre la calidad de la flor recibida.',
    benefits: [
      'Formularios de control de calidad con carga de fotos de reclamo.',
      'Cálculo automatizado de NPS (Net Promoter Score) de la finca.',
      'Detección de problemas de transporte aérea/marítima.'
    ],
    screenshotPlaceholder: 'Módulo de encuestas y reclamos con registro fotográfico del estado de la flor.'
  }
]

export const UPCOMING_FEATURES: UpcomingFeature[] = [
  {
    id: 'contabilidad',
    title: 'Contabilidad Integrada',
    description: 'Plan de cuentas adaptado al sector agrícola, depreciación automática de plantas madre y conciliación bancaria.',
    iconName: 'CalculatorIcon'
  },
  {
    id: 'rrhh',
    title: 'Recursos Humanos',
    description: 'Control de asistencia mediante reconocimiento facial en invernadero, cálculo de nómina y pago de horas extras.',
    iconName: 'IdentificationIcon'
  },
  {
    id: 'app-movil',
    title: 'Aplicación Móvil Offline',
    description: 'App nativa para Android y iOS que permite registrar datos en invernaderos sin conectividad a internet.',
    iconName: 'DevicePhoneMobileIcon'
  },
  {
    id: 'integraciones-futuras',
    title: 'Integraciones con IOT',
    description: 'Sincronización con sensores de humedad de suelo, estaciones meteorológicas y básculas electrónicas industriales.',
    iconName: 'CloudIcon'
  }
]

export const FAQS: FAQItem[] = [
  {
    question: '¿El software de VIS funciona sin internet dentro de las fincas?',
    answer: 'Sí. Nuestras soluciones están diseñadas considerando la realidad en Ecuador. Los operarios pueden registrar labores y lecturas de forma local.'
  },
  {
    question: '¿Cuánto tiempo toma la implementación completa del sistema en una finca?',
    answer: 'La implementación promedio toma entre 1 a 2 dias, por la interfaz amigable que maneja. Incluye levantamiento de procesos, migración de datos históricos, capacitación al personal y acompañamiento técnico en sitio.'
  },
  {
    question: '¿El sistema está actualizado con las normativas vigentes del SRI?',
    answer: 'Totalmente. El software se conecta mediante la API oficial para emitir facturas, notas de crédito, guías de remisión y retenciones electrónicas, actualizándose automáticamente ante cualquier reforma tributaria en Ecuador.'
  },
  {
    question: '¿Qué tipo de soporte técnico ofrecen?',
    answer: 'Ofrecemos soporte corporativo para incidencias críticas de exportación, soporte técnico prioritario vía WhatsApp, y un gestor de cuentas dedicado para optimizar el uso de la herramienta. Además, realizamos visitas de control de calidad.'
  }
]

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'seis-anos-digitalizando-campo-historia-trayectoria-vis-floricolas-ecuador',
    title: '6 años digitalizando el agro: La historia de VIS en las florícolas de Ecuador',
    excerpt: 'Celebramos 6 años de trayectoria desarrollando software especializado para florícolas de exportación, impulsando la productividad y la automatización.',
    content: [
      'Hace seis años, VIS Tecnología & Desarrollo dio sus primeros pasos con una visión muy clara: revolucionar la forma en que las fincas florícolas de exportación en Ecuador gestionaban sus operaciones. Lo que comenzó como un pequeño proyecto piloto en Cayambe para digitalizar el control de entradas en verde, hoy en día se ha consolidado como una suite tecnológica integral de nivel corporativo que gestiona millones de tallos despachados mensualmente.',
      'A lo largo de este trayecto de seis años, hemos aprendido que la clave para digitalizar el agro no está solo en escribir líneas de código sofisticadas, sino en caminar la finca. Entender las dinámicas del campo, capacitar con paciencia al personal operativo y adaptarnos a las fluctuaciones climáticas y logísticas del país han sido los verdaderos motores de nuestra evolución.',
      'Nuestras soluciones han madurado de la mano de nuestros clientes. Módulos complejos como la proyección predictiva de cosechas mediante Inteligencia Artificial y la integración en tiempo real del empaque con las directrices de facturación oficial del SRI nacieron directamente de mesas de trabajo conjuntas con administradores y directivos agrícolas.',
      'Hoy, celebramos 6 años agradeciendo la confianza de las fincas florícolas en Cotopaxi, Cayambe y Tabacundo que han depositado el corazón de sus datos comerciales y de inventario en nuestra plataforma. Nuestro compromiso sigue firme: continuar innovando y entregando el mejor soporte técnico de campo para asegurar que las flores ecuatorianas sigan liderando los mercados globales.'
    ],
    category: 'Trayectoria',
    date: '28 de Junio, 2026',
    readTime: '4 min de lectura',
    image: '/finca-equipo-nycol.jpg',
    author: {
      name: 'Ing. Javier Flores',
      role: 'Director de Innovación en VIS',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=150&h=150'
    }
  },
  {
    slug: 'como-proyectar-produccion-floricolas-inteligencia-artificial',
    title: 'Cómo proyectar la producción florícola para San Valentín usando Inteligencia Artificial',
    excerpt: 'Descubre cómo la analítica predictiva y los algoritmos inteligentes reducen el margen de error en las proyecciones de cosecha para las fechas de exportación más importantes del año.',
    content: [
      'La temporada de San Valentín representa hasta el 30% de los ingresos anuales de una florícola de exportación en Ecuador. En este escenario de alta presión, proyectar con precisión cuántos tallos de rosas rojas (como la variedad Explorer) estarán listos para el corte cada día de enero y febrero no es solo una tarea operativa, sino una decisión financiera de alto impacto.',
      'Tradicionalmente, las proyecciones se realizaban basándose en la experiencia acumulada del agrónomo y hojas de cálculo que promediaban ciclos pasados. Sin embargo, factores climáticos extremos como El Niño, variaciones imprevistas en la radiación solar y la salud del suelo hacían que estas estimaciones tuvieran márgenes de error de entre el 15% y el 25%, lo que significaba flor que se quedaba sin vender o pedidos comprometidos que no se podían completar.',
      'La Inteligencia Artificial (IA) cambia estas reglas de juego. Al cruzar datos meteorológicos locales históricos, sensores térmicos dentro de los bloques de invernadero y el registro detallado de cosechas anteriores, los modelos predictivos específicos para floricultura pueden pronosticar los volúmenes de producción diaria con un margen de error inferior al 8%.',
      'Implementar este tipo de tecnologías permite a las fincas negociar con anticipación y confianza sus cupos de carga con las aerolíneas, cerrar contratos de compraventa con importadores en Estados Unidos o Europa sin temor a penalizaciones por incumplimiento, y planificar las jornadas de trabajo y consumo de materiales de empaque con máxima eficiencia.',
      'En VIS, hemos integrado modelos predictivos en el corazón de nuestra plataforma de Producción, permitiendo a las fincas ecuatorianas tomar el control absoluto de sus curvas de cosecha en las épocas más críticas.'
    ],
    category: 'Tecnología y Agro',
    date: '15 de Mayo, 2026',
    readTime: '5 min de lectura',
    image: '/postcosecha-vista-aerea.jpg',
    author: {
      name: 'Ing. Javier Flores',
      role: 'Director de Innovación en VIS',
      avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=150&h=150'
    }
  },
  {
    slug: 'clave-trazabilidad-cumplimiento-certificaciones-exportacion-flores',
    title: 'La clave de la trazabilidad para el cumplimiento de certificaciones florícolas internacionales',
    excerpt: 'El mercado global exige estándares rigurosos de sostenibilidad y seguridad. Analizamos cómo el registro digital simplifica el cumplimiento de sellos como BASC y Flor Ecuador.',
    content: [
      'Los importadores de flores en mercados exigentes como Japón, la Unión Europea y Norteamérica no solo evalúan la apariencia y vida en florero de las rosas, claveles y girasoles; también exigen pruebas sólidas de que el producto ha sido cultivado bajo condiciones laborales justas, con bajo impacto ambiental y en cadenas de suministro seguras.',
      'Sellos internacionales como BASC (Business Alliance for Secure Commerce) y la certificación local "Flor Ecuador" demandan un registro estricto de todas las operaciones físicas y digitales. Cumplir con estas auditorías solía requerir semanas de preparación, archivadores llenos de hojas de control y un alto riesgo de error humano.',
      'La trazabilidad digital total permite mapear la historia completa de cada caja que sale de la finca. Desde el lote específico del invernadero donde se cortó el tallo, pasando por la mesa de postcosecha donde fue clasificado, el operario que armó el bonche, y el chofer del camión que lo llevó al aeropuerto de Tababela.',
      'Además del cumplimiento normativo, un sistema de trazabilidad digital actúa como un escudo de reputación para la florícola. Si un importador en Miami notifica que una caja llegó con problemas de calidad, la finca puede rastrear en minutos en qué fecha se cortó, qué tratamientos postcosecha recibió e identificar si el inconveniente ocurrió por un fallo en la cadena de frío del transporte aéreo.',
      'Digitalizar el flujo no es solo burocracia: es una inversión estratégica que abre las puertas a los supermercados y distribuidores más rentables del mundo.'
    ],
    category: 'Certificaciones',
    date: '28 de Abril, 2026',
    readTime: '4 min de lectura',
    image: '/empaque-nycol.jpg',
    author: {
      name: 'Lcda. María Elena Ruiz',
      role: 'Especialista en Cumplimiento y Calidad',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=150&h=150'
    }
  },
  {
    slug: 'reduccion-costos-empaque-flores-control-inventario-materiales',
    title: 'Reducción de costos de empaque en postcosecha mediante un control estricto de materiales',
    excerpt: 'El desperdicio inconsciente de cajas, capuchones y ligas puede drenar miles de dólares. Te mostramos cómo el costeo en tiempo real optimiza la postcosecha.',
    content: [
      'El costo de un tallo de flor de exportación no se compone únicamente de tierra, agua y agroquímicos. El empaque (los cartones de exportación, las láminas de plástico, los capuchones microperforados y las ligas) representa uno de los gastos variables más significativos en la operación diaria de la postcosecha.',
      'En muchas fincas, el control de inventario de estos insumos se realiza de forma global a fin de mes. Esto crea un "punto ciego" operativo: se detectan faltantes o sobreconsumos cuando ya no es posible corregirlos, lo que eleva el costo por tallo empacado y distorsiona el margen de ganancia.',
      'Un control digitalizado de consumo vincula directamente los insumos consumidos con la orden de empaque de cada caja. Al registrar en el sistema que se está preparando una caja tipo Full de Rosas de 50 cm, la plataforma descuenta automáticamente del inventario la cantidad exacta de capuchones y el cartón correspondiente.',
      'Si un operario utiliza cartones de especificación superior o desecha material por un mal manejo, el sistema reporta la desviación de inmediato en el panel de supervisión. Esto permite tomar acciones correctivas inmediatas, capacitaciones a operarios y compras más ajustadas.',
      'Nuestros clientes en el sector florícola ecuatoriano reportan una reducción promedio de entre el 12% y el 18% en costos de materiales de empaque durante el primer semestre de uso de la herramienta.'
    ],
    category: 'Finanzas y Gestión',
    date: '10 de Marzo, 2026',
    readTime: '6 min de lectura',
    image: '/postcosecha-galpon.jpg',
    author: {
      name: 'Eco. Diego Torres',
      role: 'Consultor de Eficiencia Operativa',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150&h=150'
    }
  }
]
