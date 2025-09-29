# Guía de Despliegue en Firebase Hosting

## 📋 **Requisitos Previos**

1. **Cuenta de Firebase** en https://firebase.google.com/
2. **Node.js** (versión 18 o superior)
3. **Firebase CLI** instalado globalmente
4. **Cuenta de GitHub** (para integración continua)

## 🔧 **Instalación de Firebase CLI**

```bash
# Instalar Firebase CLI globalmente
npm install -g firebase-tools

# Iniciar sesión en Firebase
firebase login
```

## 🏗️ **Cambios Necesarios en el Proyecto**

### 1. **Instalar Dependencias de Firebase**

```bash
# Instalar Firebase Functions y Hosting
npm install firebase-functions firebase-admin
npm install --save-dev firebase-tools
```

### 2. **Crear Archivo de Configuración de Firebase**

Crea un archivo `firebase.json` en la raíz del proyecto:

```json
{
  "functions": {
    "source": ".",
    "runtime": "nodejs20"
  },
  "hosting": {
    "public": ".",
    "ignore": [
      "firebase.json",
      "**/.*",
      "**/node_modules/**"
    ],
    "rewrites": [
      {
        "source": "**",
        "function": "nextServer"
      }
    ]
  }
}
```

### 3. **Crear Archivo de Funciones de Firebase**

Crea un archivo `index.js` en la raíz del proyecto:

```javascript
const { https } = require('firebase-functions');
const { default: next } = require('next');

const nextjsServer = next({
  dev: false,
  conf: {
    distDir: '.next',
    images: {
      domains: ['localhost']
    }
  }
});

const nextjsHandle = nextjsServer.getRequestHandler();

exports.nextServer = https.onRequest((request, response) => {
  return nextjsServer.prepare().then(() => {
    return nextjsHandle(request, response);
  });
});
```

### 4. **Modificar next.config.ts para Firebase**

Actualiza tu archivo `next.config.ts`:

```typescript
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Configuración optimizada para Firebase
  reactStrictMode: true,
  typescript: {
    ignoreBuildErrors: false,
  },
  eslint: {
    ignoreDuringBuilds: false,
  },
  // Optimización de imágenes para Firebase
  images: {
    domains: ['localhost', 'your-project.firebaseapp.com'],
    formats: ['image/webp', 'image/avif'],
    unoptimized: false,
  },
  // Configuración experimental para Webpack
  experimental: {
    optimizePackageImports: ['lucide-react', '@radix-ui/react-*'],
  },
  // Soporte para módulos grandes
  webpack: (config, { dev, isServer }) => {
    if (!dev && isServer) {
      config.optimization.splitChunks = {
        chunks: 'all',
        cacheGroups: {
          vendor: {
            test: /[\\/]node_modules[\\/]/,
            name: 'vendors',
            chunks: 'all',
            priority: 10,
          },
          common: {
            name: 'common',
            minChunks: 2,
            chunks: 'all',
            priority: 5,
          },
        },
      };
    }
    return config;
  },
  // Configuración para Firebase Functions
  output: 'standalone',
  distDir: '.next',
};

export default nextConfig;
```

### 5. **Actualizar package.json para Firebase**

Modifica los scripts en tu `package.json`:

```json
{
  "scripts": {
    "dev": "next dev",
    "build": "prisma generate && next build",
    "start": "next start",
    "lint": "next lint",
    "db:push": "prisma db push",
    "db:generate": "prisma generate",
    "db:migrate": "prisma migrate dev",
    "db:reset": "prisma migrate reset",
    "db:studio": "prisma studio",
    "deploy": "firebase deploy",
    "deploy:functions": "firebase deploy --only functions",
    "deploy:hosting": "firebase deploy --only hosting",
    "logs": "firebase functions:log"
  }
}
```

## 🚀 **Pasos para Desplegar en Firebase**

### 1. **Inicializar Proyecto Firebase**

```bash
# Inicializar proyecto Firebase en el directorio
firebase init

# Selecciona las siguientes opciones:
# - Functions: Configurar y desplegar Cloud Functions
# - Hosting: Configurar y desplegar Firebase Hosting sites
# - Use an existing project: Selecciona tu proyecto de Firebase
# - Language: JavaScript
# - ESLint: No
# - Install dependencies: Yes
# - Configure as a single-page app: Yes
# - Set up automatic builds and deploys with GitHub: Yes (opcional)
```

### 2. **Configurar Variables de Entorno**

```bash
# Establecer variables de entorno para Firebase
firebase functions:config:set prisma.database_url="your_database_url"
firebase functions:config:set nextauth.secret="your_nextauth_secret"
firebase functions:config:set nextauth.url="your_firebase_url"
```

### 3. **Construir la Aplicación**

```bash
# Generar Prisma Client
npm run db:generate

# Construir la aplicación
npm run build
```

### 4. **Desplegar en Firebase**

```bash
# Desplegar funciones y hosting
npm run deploy

# O desplegar por separado
npm run deploy:functions
npm run deploy:hosting
```

## 🔧 **Configuración Adicional para Base de Datos**

### 1. **Configurar Prisma para Firebase**

Si usas Prisma con Firebase, necesitarás configurar la conexión a la base de datos. Crea un archivo `.env`:

```env
# Variables de entorno para desarrollo
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET="your-secret-key"
NEXTAUTH_URL="http://localhost:3000"
```

### 2. **Configurar Base de Datos en Producción**

Para producción, puedes usar:
- **Firebase Realtime Database** (para datos simples)
- **Cloud Firestore** (para documentos más complejos)
- **Cloud SQL** (para bases de datos relacionales)

Ejemplo de configuración para Cloud SQL:

```typescript
// lib/db.ts
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient({
  datasources: {
    db: {
      url: process.env.DATABASE_URL,
    },
  },
});

export default prisma;
```

## 🌐 **Configuración de Dominio Personalizado**

### 1. **Configurar Dominio en Firebase Console**

1. Ve a Firebase Console → Hosting → Dominios
2. Agrega tu dominio personalizado
3. Sigue las instrucciones para verificar el dominio

### 2. **Configurar DNS**

Agrega los registros DNS proporcionados por Firebase en tu proveedor de dominio.

## 🔄 **Integración Continua con GitHub**

### 1. **Configurar GitHub Actions**

Crea un archivo `.github/workflows/firebase-deploy.yml`:

```yaml
name: Deploy to Firebase

on:
  push:
    branches: [ main ]

jobs:
  build:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        
    - name: Install dependencies
      run: npm ci
      
    - name: Generate Prisma Client
      run: npm run db:generate
      
    - name: Build Next.js
      run: npm run build
      
    - name: Deploy to Firebase
      uses: w9jds/firebase-action@master
      with:
        args: deploy
      env:
        FIREBASE_TOKEN: ${{ secrets.FIREBASE_TOKEN }}
```

### 2. **Configurar Secretos de GitHub**

1. Ve a tu repositorio de GitHub → Settings → Secrets and variables → Actions
2. Agrega el siguiente secreto:
   - `FIREBASE_TOKEN`: Token de Firebase (obtenido con `firebase login:ci`)

## 📊 **Monitoreo y Logs**

### 1. **Ver Logs de Funciones**

```bash
# Ver logs en tiempo real
firebase functions:log

# Ver logs de una función específica
firebase functions:log --only nextServer
```

### 2. **Monitorear Desempeño**

Usa Firebase Console para monitorear:
- Uso de funciones
- Tiempos de respuesta
- Errores y excepciones

## 🔒 **Consideraciones de Seguridad**

### 1. **Configurar CORS**

Asegúrate de configurar correctamente los encabezados CORS en Firebase:

```javascript
// index.js
const { https } = require('firebase-functions');
const { default: next } = require('next');
const cors = require('cors')({ origin: true });

const nextjsServer = next({
  dev: false,
  conf: {
    distDir: '.next',
    images: {
      domains: ['localhost', 'your-project.firebaseapp.com']
    }
  }
});

const nextjsHandle = nextjsServer.getRequestHandler();

exports.nextServer = https.onRequest((request, response) => {
  return cors(request, response, () => {
    return nextjsServer.prepare().then(() => {
      return nextjsHandle(request, response);
    });
  });
});
```

### 2. **Variables de Entorno Seguras**

Usa Firebase Functions config para variables sensibles:

```bash
firebase functions:config:set app.secret="your_secret"
```

## 🎯 **Solución de Problemas Comunes**

### 1. **Errores de Build**

```bash
# Limpiar caché
rm -rf .next
npm run build

# Verificar dependencias
npm audit
npm install
```

### 2. **Problemas con Imágenes**

Asegúrate de que el dominio de tu proyecto esté en la lista de dominios permitidos en `next.config.ts`.

### 3. **Tiempo de Espera de Funciones**

Si las funciones tardan mucho en iniciar, considera usar el plan Blaze de Firebase para tiempos de espera más largos.

## 📈 **Costos y Planes**

### 1. **Plan Spark (Gratis)**
- 1 sitio de hosting
- 10 GB de almacenamiento
- 360 MB de memoria para funciones
- 125,000 invocaciones de funciones/mes

### 2. **Plan Blaze (Pago por uso)**
- Múltiples sitios
- Almacenamiento ilimitado
- Más memoria y CPU para funciones
- Escalado automático

## 🎉 **Verificación del Despliegue**

1. **Accede a tu sitio**: `https://your-project.firebaseapp.com`
2. **Verifica todas las rutas**: Asegúrate de que todas las páginas funcionen
3. **Prueba el formulario de evaluación**: Verifica que la funcionalidad principal funcione
4. **Revisa los logs**: Monitorea cualquier error en Firebase Console

## 📞 **Soporte**

- **Documentación de Firebase**: https://firebase.google.com/docs
- **Soporte de Firebase**: https://firebase.google.com/support
- **Comunidad de Firebase**: https://firebase.community/

---

¡Felicidades! Tu aplicación Next.js ahora está desplegada en Firebase Hosting y accesible globalmente.