// category: 'fullstack' | 'ai'
// repoUrl: null + private: true  -> muestra "Team project · private repo"
// repoUrl: null sin private       -> pendiente (TODO), no muestra nada
export const projects = [
  {
    id: 'sme-management',
    category: 'fullstack',
    featured: true,
    private: true,
    repoUrl: null,
    demoUrl: null,
    title: { en: 'SME Management System', es: 'Sistema de gestión para PyMEs' },
    summary: {
      en: 'Next.js dashboard and React Native store with synced inventory.',
      es: 'Panel web en Next.js y tienda móvil en React Native con inventario sincronizado.',
    },
    description: {
      en: 'A full-stack ecosystem for small and medium-sized businesses: owners run inventory, customers and catalog from a web app, while their customers browse and buy from a mobile app.',
      es: 'Un ecosistema full-stack para pequeñas y medianas empresas: los dueños gestionan inventario, clientes y catálogo desde una app web, y sus clientes navegan y compran desde una app móvil.',
    },
    highlights: [
      {
        en: 'Web app in Next.js (TypeScript) for inventory, customers, catalog and operations.',
        es: 'App web en Next.js (TypeScript) para inventario, clientes, catálogo y operaciones.',
      },
      {
        en: 'React Native app with product browsing, cart and purchase flow.',
        es: 'App en React Native con catálogo, carrito y proceso de compra.',
      },
      {
        en: 'Central API with Prisma over MySQL and a relational model that keeps inventory in sync in real time.',
        es: 'API central con Prisma sobre MySQL y un modelo relacional que sincroniza el inventario en tiempo real.',

      },
    ],
    stack: ['Next.js', 'TypeScript', 'React Native', 'Prisma', 'MySQL'],
  },
  {
    id: 'donations-platform',
    category: 'fullstack',
    featured: true,
    private: true,
    repoUrl: null,
    demoUrl: null,
    title: { en: 'Donations Platform', es: 'Plataforma de donaciones' },
    summary: {
      en: 'Web, mobile and API connecting donors with elderly homes.',
      es: 'Web, móvil y API que conectan donantes con hogares de ancianos.',
    },
    description: {
      en: 'A full-stack solution with a React web app, a React Native mobile app and an ASP.NET backend to manage donations for elderly homes.',
      es: 'Una solución full-stack con app web en React, app móvil en React Native y backend en ASP.NET para gestionar donaciones a hogares de ancianos.',
    },
    highlights: [
      {
        en: 'REST APIs for user management, donations and transactions.',
        es: 'APIs REST para gestión de usuarios, donaciones y transacciones.',
      },
      {
        en: 'User authentication, donation workflows and data persistence.',
        es: 'Autenticación de usuarios, flujos de donación y persistencia de datos.',
      },
    ],
    stack: ['React', 'React Native', 'ASP.NET'],
  },

  {
    id: 'insurance-ai-agent',
    category: 'ai',
    featured: true,
    repoUrl: 'https://github.com/AliciaV15/insurance-ai-agent',
    demoUrl: null,
    title: { en: 'AI Agent for Call Centers', es: 'Agente de IA para call centers' },
    summary: {
      en: 'ReAct agent with RAG that checks coverage and escalates claims.',
      es: 'Agente ReAct con RAG que verifica coberturas y escala reclamos.',
    },
    description: {
      en: 'An AI agent that automates insurance customer support, built during my time at Discovery AI.',
      es: 'Un agente de IA que automatiza la atención al cliente de seguros, construido durante mi etapa en Discovery AI.',
    },
    highlights: [
      {
        en: 'LangChain agent following the ReAct architecture.',
        es: 'Agente con LangChain siguiendo la arquitectura ReAct.',
      },
      {
        en: 'RAG pipeline on ElasticSearch to reason over policy documents, plus PostgreSQL access to customers, policies and claims.',
        es: 'Pipeline RAG sobre ElasticSearch para razonar sobre pólizas, y acceso a PostgreSQL para clientes, pólizas y reclamos.',
      },
      {
        en: 'Tool calling to validate coverage, calculate benefit limits, check claim eligibility and escalate sensitive cases to humans.',
        es: 'Tool calling para validar coberturas, calcular límites, determinar elegibilidad de reclamos y escalar casos sensibles a personas.',
      },
    ],
    stack: ['Python', 'LangChain', 'ElasticSearch', 'PostgreSQL', 'SQLAlchemy'],
  },
  {

    id: 'customer-intelligence-agent',
    category: 'ai',
    featured: true,
    repoUrl: 'https://github.com/AliciaV15/customer-intelligence-ai-agent',
    demoUrl: null,
    title: { en: 'Customer Intelligence Agent', es: 'Agente de Customer Intelligence' },
    summary: {
      en: 'RFM and K-Means segmentation with a Gemini-powered consultant.',
      es: 'Segmentación RFM y K-Means con un consultor impulsado por Gemini.',
    },
    description: {
      en: 'Customer behavior analysis over more than three years of sales data, delivered through a conversational AI consultant.',
      es: 'Análisis del comportamiento de clientes sobre más de tres años de ventas, entregado a través de un consultor conversacional con IA.',
    },
    highlights: [
      {
        en: 'Segmentation with RFM, StandardScaler and K-Means, choosing clusters with the Elbow Method and Silhouette Score.',
        es: 'Segmentación con RFM, StandardScaler y K-Means, eligiendo clusters con el método del codo y Silhouette Score.',
      },
      {
        en: 'Business-ready profiles: spending behavior, preferred products, purchase frequency and churn risk.',
        es: 'Perfiles listos para negocio: gasto, productos preferidos, frecuencia de compra y riesgo de abandono.',
      },
      {
        en: 'LangChain consultant with Gemini and several analysis tools that answer in natural language.',
        es: 'Consultor con LangChain y Gemini, con varias herramientas de análisis que responde en lenguaje natural.',
      },
    ],
    stack: ['Python', 'Pandas', 'K-Means', 'LangChain', 'Gemini'],
  },
  {
    id: 'product-sales-prediction',

    category: 'ai',
    featured: false,
    repoUrl: 'https://github.com/AliciaV15/product-sales-prediction-ml',
    demoUrl: null,
    title: { en: 'Product Sales Prediction', es: 'Predicción de ventas por producto' },
    summary: {
      en: 'Neural network that predicts sales per product and month.',
      es: 'Red neuronal que predice ventas por producto y por mes.',
    },
    description: {
      en: 'A machine learning system that predicts product-level sales with neural networks and advanced feature engineering, from raw data ingestion to model training, evaluation and export.',
      es: 'Un sistema de machine learning que predice ventas a nivel de producto con redes neuronales e ingeniería de características avanzada, desde la ingesta de datos hasta el entrenamiento, evaluación y exportación del modelo.',
    },
    highlights: [
      { en: 'Product-level predictions.', es: 'Predicciones por producto.' },
      { en: 'Monthly performance comparison.', es: 'Comparación de rendimiento mensual.' },
      {
        en: 'Accuracy per product and per month.',
        es: 'Precisión por producto y por mes.',
      },
      {
        en: 'Error analysis, absolute and percentage.',
        es: 'Análisis de error, absoluto y porcentual.',
      },
    ],
    stack: ['Python', 'Neural Networks', 'Feature Engineering'],
  },
  {
    id: 'sales-forecasting-nn',
    category: 'ai',
    featured: false,
    repoUrl: 'https://github.com/AliciaV15/sales-forecasting-neural-network',

    demoUrl: null,
    title: { en: 'Sales Forecasting Neural Network', es: 'Red neuronal de pronóstico de ventas' },
    summary: {
      en: 'Deep learning time series model for total sales.',
      es: 'Modelo de deep learning de series de tiempo para ventas totales.',
    },
    description: {
      en: 'A deep learning model for time series forecasting of total sales: it processes raw transactional data, builds temporal features and predicts future sales performance.',
      es: 'Un modelo de deep learning para pronosticar series de tiempo de ventas totales: procesa datos transaccionales, construye características temporales y predice el desempeño futuro.',
    },
    highlights: [],
    stack: ['Python', 'Deep Learning', 'Time Series'],
  },
  {
    id: 'document-search',
    category: 'ai',
    featured: false,
    repoUrl: 'https://github.com/AliciaV15/pdf-search-elasticsearch',
    demoUrl: null,
    title: { en: 'Document Analysis & Search', es: 'Análisis y búsqueda de documentos' },
    summary: {
      en: 'Semantic search over large collections of enterprise PDFs.',
      es: 'Búsqueda semántica sobre grandes colecciones de PDFs empresariales.',
    },
    description: {
      en: 'A semantic search system that turns unstructured PDF content into searchable knowledge, using parsing and indexing pipelines on ElasticSearch.',
      es: 'Un sistema de búsqueda semántica que convierte el contenido no estructurado de PDFs en conocimiento consultable, con pipelines de parsing e indexación en ElasticSearch.',
    },
    highlights: [],
    stack: ['Python', 'ElasticSearch', 'PDF processing'],
  },
  {

    id: 'unet-brain-mri',
    category: 'ai',
    featured: false,
    repoUrl: 'https://github.com/AliciaV15/brain-tumor-mri-segmentation',    
    demoUrl: null,
    title: { en: 'Brain Tumor MRI Segmentation', es: 'Segmentación de tumores cerebrales en MRI' },
    summary: {
      en: 'U-Net that segments brain tumors in MRI scans.',
      es: 'U-Net que segmenta tumores cerebrales en resonancias.',
    },
    description: {
      en: 'Convolutional neural networks (U-Net) in TensorFlow/Keras to segment brain tumors, evaluated with Dice Score and tuned with regularization to prevent overfitting.',
      es: 'Redes neuronales convolucionales (U-Net) en TensorFlow/Keras para segmentar tumores cerebrales, evaluadas con Dice Score y ajustadas con regularización para evitar el sobreajuste.',
    },
    highlights: [],
    stack: ['Python', 'TensorFlow', 'Keras', 'U-Net', 'Machine Learning'],
  },
  {
    id: 'zephyr-chatbot',
    category: 'ai',
    featured: false,
    repoUrl: 'https://github.com/AliciaV15/Zephyr-7B-Beta_FineTuning',    
    demoUrl: null,
    title: { en: 'Academic Assistance Chatbot', es: 'Chatbot de asistencia académica' },
    summary: {
      en: 'Fine-tuned Zephyr LLM served through FastAPI.',
      es: 'LLM Zephyr con fine-tuning, servido con FastAPI.',
    },
    description: {
      en: 'A chatbot built by fine-tuning an LLM (Zephyr), with prompt engineering strategies, evaluation workflows and a FastAPI deployment.',
      es: 'Un chatbot construido con fine-tuning de un LLM (Zephyr), con estrategias de prompt engineering, flujos de evaluación y despliegue con FastAPI.',
    },

    highlights: [],
    stack: ['Python', 'LLM fine-tuning', 'FastAPI'],
  },
  {
    id: 'tourism-kiosks',
    category: 'fullstack',
    featured: false,
    private: true,
    repoUrl: null, 
    demoUrl: null,
    title: { en: 'Tourism Information Kiosks', es: 'Kioscos de información turística' },
    summary: {
      en: 'Fast, accessible interfaces for urban information kiosks.',
      es: 'Interfaces rápidas y accesibles para kioscos urbanos de información.',
    },
    description: {
      en: 'Frontend for high-traffic, always-on kiosks with responsive design in Tailwind CSS, optimized cloud image storage, and an ASP.NET backend for dynamic content and real-time updates.',
      es: 'Frontend para kioscos de alto tráfico y uso continuo, con diseño responsivo en Tailwind CSS, almacenamiento de imágenes en la nube optimizado y un backend ASP.NET para contenido dinámico y actualizaciones en tiempo real.',
    },
    highlights: [],
    stack: ['React', 'ASP.NET', 'Tailwind CSS'],
  },
  {
    id: 'incuvalab',
    category: 'fullstack',
    featured: false,
    private: true,
    repoUrl: null,
    demoUrl: null,
    title: { en: 'Incuvalab Platform', es: 'Plataforma Incuvalab' },
    summary: {
      en: 'Web system to manage student entrepreneurship at a university.',
      es: 'Sistema web para gestionar el emprendimiento estudiantil en una universidad.',

    },
    description: {
      en: 'A Laravel and MySQL web system with MVC architecture, authentication, project management and administrative dashboards.',
      es: 'Un sistema web en Laravel y MySQL con arquitectura MVC, autenticación, gestión de proyectos y paneles administrativos.',
    },
    highlights: [],
    stack: ['Laravel', 'MySQL'],
  },
]

export const featuredProjects = projects.filter((p) => p.featured)
export const otherProjects = projects.filter((p) => !p.featured)