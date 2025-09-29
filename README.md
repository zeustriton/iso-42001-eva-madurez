# 🚀 ISO 42001 Assessment Tool

Una aplicación web moderna y lista para producción diseñada para evaluar la madurez de sistemas de gestión de inteligencia artificial según la norma ISO/IEC 42001, incluyendo la regulación peruana DS 115-2025-PCM.

## ✨ Características Principales

Esta herramienta proporciona una evaluación completa de sistemas de gestión de IA con:

### 🎯 Evaluación de Normas
- **ISO/IEC 42001** - Estándar internacional para sistemas de gestión de IA
- **DS 115-2025-PCM** - Regulación peruana complementaria
- **Evaluación interactiva** mediante formularios dinámicos
- **Análisis de madurez** con visualización gráfica

### 🎨 Interfaz de Usuario
- **Diseño responsivo** optimizado para todos los dispositivos
- **Componentes modernos** con shadcn/ui y Tailwind CSS
- **Navegación intuitiva** entre diferentes secciones
- **Modo oscuro/claro** para mejor experiencia de usuario

### 📊 Funcionalidades Avanzadas
- **Generación de reportes PDF** con resultados detallados
- **Visualización de datos** con gráficos interactivos
- **Gestión de versiones** para diferentes normativas
- **Seguimiento de cumplimiento** legal y normativo

## 🛠️ Tecnología Utilizada

### 🎯 Framework Principal
- **⚡ Next.js 15** - Framework React para producción con App Router
- **📘 TypeScript 5** - JavaScript tipado para mejor experiencia de desarrollo
- **🎨 Tailwind CSS 4** - Framework CSS utility-first para desarrollo rápido de UI

### 🧩 Componentes y Estilos
- **🧩 shadcn/ui** - Componentes de alta calidad y accesibles
- **🎯 Lucide React** - Biblioteca de iconos consistente y hermosa
- **🌈 Framer Motion** - Biblioteca de animaciones para React
- **🎨 Next Themes** - Modo oscuro perfecto en 2 líneas de código

### 📋 Formularios y Validación
- **🎣 React Hook Form** - Formularios performantes con validación fácil
- **✅ Zod** - Validación de esquemas TypeScript-first

### 🔄 Gestión de Estado y Datos
- **🐻 Zustand** - Gestión de estado simple y escalable
- **🔄 TanStack Query** - Sincronización de datos potente para React
- **🌐 Axios** - Cliente HTTP basado en promesas

### 🗄️ Base de Datos y Backend
- **🗄️ Prisma** - ORM Node.js y TypeScript de próxima generación
- **🔐 NextAuth.js** - Solución de autenticación completa de código abierto

### 🎨 Características Avanzadas de UI
- **📊 TanStack Table** - Headless UI para construir tablas y cuadrículas
- **🖱️ DND Kit** - Kit moderno de arrastrar y soltar para React
- **📊 Recharts** - Biblioteca de gráficos construida con React y D3
- **🖼️ Sharp** - Procesamiento de imágenes de alto rendimiento

### 🌍 Internacionalización y Utilidades
- **🌍 Next Intl** - Biblioteca de internacionalización para Next.js
- **📅 Date-fns** - Biblioteca de utilidades de fecha JavaScript moderna
- **🪝 ReactUse** - Colección de hooks React esenciales

## 🎯 Por Qué Esta Herramienta?

- **🏎️ Desarrollo Rápido** - Herramientas preconfiguradas y mejores prácticas
- **🎨 Interfaz Hermosa** - Biblioteca completa de componentes shadcn/ui
- **🔒 Seguridad Tipada** - Configuración TypeScript completa con validación Zod
- **📱 Diseño Responsivo** - Principios mobile-first con animaciones suaves
- **🗄️ Base de Datos Lista** - Prisma ORM configurado para desarrollo rápido
- **🔐 Autenticación Incluida** - NextAuth.js para flujos de autenticación seguros
- **📊 Visualización de Datos** - Gráficos, tablas y funcionalidad drag-and-drop
- **🌍 i18n Preparado** - Soporte multiidioma con Next Intl
- **🚀 Lista para Producción** - Configuración optimizada para despliegue

## 🚀 Inicio Rápido

```bash
# Instalar dependencias
npm install

# Generar cliente Prisma
npm run db:generate

# Iniciar servidor de desarrollo
npm run dev

# Construir para producción
npm run build

# Iniciar servidor de producción
npm start
```

Abre [http://localhost:3000](http://localhost:3000) para ver la aplicación en ejecución.

## 📋 Estructura del Proyecto

```
src/
├── app/                 # Páginas de Next.js App Router
├── components/          # Componentes React reutilizables
│   └── ui/             # Componentes shadcn/ui
├── hooks/              # Hooks personalizados de React
└── lib/                # Funciones de utilidad y configuraciones
```

## 🎨 Funcionalidades Disponibles

### 🧩 Componentes UI (shadcn/ui)
- **Layout**: Card, Separator, Aspect Ratio, Paneles Resizables
- **Formularios**: Input, Textarea, Select, Checkbox, Radio Group, Switch
- **Feedback**: Alert, Toast (Sonner), Progress, Skeleton
- **Navegación**: Breadcrumb, Menubar, Navigation Menu, Pagination
- **Overlay**: Dialog, Sheet, Popover, Tooltip, Hover Card
- **Visualización**: Badge, Avatar, Calendar

### 📊 Características Avanzadas de Datos
- **Tablas**: Tablas de datos potentes con ordenamiento, filtrado, paginación
- **Gráficos**: Visualizaciones hermosas con Recharts
- **Formularios**: Formularios type-safe con React Hook Form + Zod

### 🎨 Características Interactivas
- **Animaciones**: Micro-interacciones suaves con Framer Motion
- **Arrastrar y Soltar**: Funcionalidad moderna con DND Kit
- **Cambio de Tema**: Soporte integrado para modo oscuro/claro

### 🔐 Integración Backend
- **Autenticación**: Flujos de autenticación listos para usar con NextAuth.js
- **Base de Datos**: Operaciones type-safe con Prisma
- **Cliente API**: Peticiones HTTP con Axios + TanStack Query
- **Gestión de Estado**: Simple y escalable con Zustand

### 🌍 Características de Producción
- **Internacionalización**: Soporte multiidioma con Next Intl
- **Optimización de Imágenes**: Procesamiento automático con Sharp
- **Seguridad Tipada**: TypeScript end-to-end con validación Zod
- **Hooks Esenciales**: 100+ hooks React útiles para patrones comunes

## 🎯 Módulos de Evaluación

### 📋 Evaluación ISO 42001
- **Contexto de la Organización** - Comprensión del entorno organizacional
- **Liderazgo** - Compromiso y política de IA
- **Planificación** - Gestión de riesgos y objetivos
- **Soporte** - Recursos y competencias
- **Operación** - Controles y procesos
- **Evaluación** - Monitoreo y auditoría
- **Mejora** - Acciones correctivas y mejora continua

### 📋 Evaluación DS 115-2025-PCM
- **Requisitos Específicos** - Adaptación peruana de la norma
- **Plazos de Cumplimiento** - Fechas límite regulatorias
- **Documentación Requerida** - Evidencias necesarias
- **Procedimientos Específicos** - Procesos locales

## 🚀 Despliegue

La aplicación está preparada para ser desplegada en múltiples plataformas:

### 🌐 Vercel
```bash
# Configurar variables de entorno
cp .env.example .env.local

# Desplegar en Vercel
npx vercel --prod
```

### 🔥 Firebase Hosting
```bash
# Instalar Firebase CLI
npm install -g firebase-tools
firebase login

# Inicializar proyecto
firebase init

# Desplegar
npm run deploy
```

## 📝 Contribución

Este proyecto es una herramienta de evaluación de normas de IA de código abierto. Las contribuciones son bienvenidas para mejorar la funcionalidad y añadir nuevas normativas.

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo LICENSE para detalles.

---

Desarrollado con ❤️ para la comunidad de gestión de IA. Herramienta de evaluación de normas ISO 42001 y DS 115-2025-PCM.
