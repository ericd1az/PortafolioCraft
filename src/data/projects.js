import alertBandImage from '../assets/images/projects/alertbanddddddd.jpeg'
import alert1Image from '../assets/images/projects/alert1.jpeg'
import alert2Image from '../assets/images/projects/alert2.jpeg'
import alert3Image from '../assets/images/projects/alert3.jpeg'
import alert4Image from '../assets/images/projects/alert4.jpeg'
import brainCareImage from '../assets/images/projects/braincareeee.jpeg'
import brain1Image from '../assets/images/projects/brain1.jpeg'
import brain2Image from '../assets/images/projects/brain2.jpeg'
import sincronizadaImage from '../assets/images/projects/sincronizadaaaassssss.jpeg'
import sin1Image from '../assets/images/projects/sin1.jpeg'
import sin2Image from '../assets/images/projects/sin2.jpeg'
import ticketazoImage from '../assets/images/projects/ticketazooooo.jpeg'
import tick1Image from '../assets/images/projects/tick1.jpeg'
import tick2Image from '../assets/images/projects/tick2.jpeg'

export const projects = [
  {
    id: 'brain-care',
    name: 'Proyecto 1',
    subtitle: 'Brain Care',
    type: 'Proyecto en equipo - Clinica',
    technologies: ['React', 'Firebase', 'CSS', 'Raspberry Pi'],
    thumbnail: brainCareImage,
    gallery: [brain1Image, brain2Image],
    shortDescription: 'Sitio web para una clinica con autenticacion, citas, perfil y panel administrativo.',
    long: {
      whatIDid:
        'Brain Care fue un proyecto en equipo para desarrollar el sitio web de una clinica. Mi participacion se centro en crear el inicio de sesion y el perfil del cliente, cuidando que el acceso fuera claro y que la informacion del usuario se mostrara de forma ordenada. Tambien fui quien migro y preparo el sitio para alojarlo en una Raspberry Pi.',
      problem:
        'La clinica necesitaba una plataforma donde los usuarios pudieran registrarse, iniciar sesion, gestionar citas y consultar su informacion, mientras el equipo administrativo mantenia control del sistema.',
      features: [
        'Inicio de sesion para clientes',
        'Perfil del cliente',
        'Registro de usuarios',
        'Sistema de citas',
        'Migracion y despliegue en Raspberry Pi',
      ],
      learnings:
        'Aprendi a conectar una experiencia de usuario con necesidades reales de autenticacion, perfil y despliegue en hardware fisico.',
    },
  },
  {
    id: 'alert-band',
    name: 'Proyecto 2',
    subtitle: 'Alert Band',
    type: 'Proyecto en equipo - IoT',
    technologies: ['React', 'Vite', 'Firebase', 'IoT'],
    thumbnail: alertBandImage,
    gallery: [alert1Image, alert2Image, alert3Image, alert4Image],
    shortDescription: 'Sitio administrativo para monitorear pulseras que detectan golpes de calor.',
    long: {
      whatIDid:
        'Alert Band fue un proyecto en equipo sobre una pulsera capaz de detectar posibles golpes de calor en zonas de trabajo. A mi me toco desarrollar todo el sitio web administrativo, pensado para que un jefe o encargado pudiera monitorear el estado de los trabajadores y revisar alertas generadas por las pulseras.',
      problem:
        'En areas donde el calor puede ser peligroso, era importante tener una forma visual de supervisar el estado de los trabajadores y reaccionar cuando una pulsera detectara una situacion de riesgo.',
      features: [
        'Panel administrativo web',
        'Monitoreo de trabajadores',
        'Visualizacion de alertas por golpe de calor',
        'Conexion con datos de la pulsera',
        'Interfaz para supervision en tiempo real',
      ],
      learnings:
        'Aprendi a construir un panel administrativo enfocado en lectura rapida de datos, estados criticos y toma de decisiones.',
    },
  },
  {
    id: 'ticketazo',
    name: 'Proyecto 3',
    subtitle: 'Ticketazo',
    type: 'Proyecto en equipo - Eventos',
    technologies: ['React', 'Node.js', 'MySQL'],
    thumbnail: ticketazoImage,
    gallery: [tick1Image, tick2Image],
    shortDescription: 'Sistema de venta de boletos para eventos con modulo administrativo.',
    long: {
      whatIDid:
        'Ticketazo fue un proyecto en equipo para crear un sitio de venta de boletos para eventos y conciertos, con una experiencia similar a plataformas de ticketing. Mi responsabilidad principal fue desarrollar la parte administrativa, donde se gestionaban eventos activos, ventas, reembolsos, dinero generado y costos.',
      problem:
        'El sistema necesitaba organizar la venta de boletos, seleccion de asientos, busqueda de eventos y administracion interna para que los encargados pudieran controlar la operacion del sitio.',
      features: [
        'Panel administrativo',
        'Gestion de eventos activos',
        'Resumen de ventas de boletos',
        'Control de reembolsos',
        'Metricas de dinero generado y costos',
      ],
      learnings:
        'Aprendi a pensar una interfaz administrativa desde datos utiles para negocio: ventas, estados, costos y acciones concretas.',
    },
  },
  {
    id: 'sincronizadas',
    name: 'Proyecto 4',
    subtitle: 'Sincronizadas',
    type: 'Proyecto en equipo - APIs',
    technologies: ['Next', 'JavaScript', 'Firebase', 'APIs'],
    thumbnail: sincronizadaImage,
    gallery: [sin1Image, sin2Image],
    shortDescription: 'Sitio con productos de varias APIs, busqueda, comparacion y funciones de usuario.',
    long: {
      whatIDid:
        'Sincronizadas fue un proyecto en equipo construido a partir de tres APIs de productos. Mi parte estuvo enfocada en todo lo relacionado con el usuario: inicio de sesion, perfil y funcionalidades conectadas a la cuenta, para que cada cliente pudiera tener una experiencia personalizada dentro del sitio.',
      problem:
        'El proyecto reunia productos de distintas fuentes y necesitaba una experiencia donde los usuarios pudieran buscar, comparar precios, comprar en grupo y publicar productos propios sin perder claridad.',
      features: [
        'Inicio de sesion',
        'Perfil de usuario',
        'Funciones relacionadas con la cuenta',
        'Busqueda de productos',
        'Comparacion de precios y compras en grupo',
      ],
      learnings:
        'Aprendi a organizar funcionalidades de usuario dentro de un proyecto con muchas fuentes de datos y varios flujos al mismo tiempo.',
    },
  },
]
