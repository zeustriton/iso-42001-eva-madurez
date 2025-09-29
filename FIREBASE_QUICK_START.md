# 🚀 Despliegue Rápido en Firebase Hosting

## Pasos para desplegar tu aplicación Next.js en Firebase

### 1. Instalar Firebase CLI
```bash
npm install -g firebase-tools
firebase login
```

### 2. Inicializar proyecto Firebase
```bash
firebase init
```
Selecciona:
- **Functions**: Configurar y desplegar Cloud Functions
- **Hosting**: Configurar y desplegar Firebase Hosting sites
- **Use an existing project**: Selecciona tu proyecto
- **Language**: JavaScript
- **ESLint**: No
- **Install dependencies**: Yes
- **Configure as a single-page app**: Yes

### 3. Instalar dependencias
```bash
npm install
```

### 4. Configurar variables de entorno
```bash
# Copiar el archivo de ejemplo
cp .env.example .env.local

# Editar .env.local con tus valores
```

### 5. Construir la aplicación
```bash
npm run db:generate
npm run build
```

### 6. Desplegar en Firebase
```bash
npm run deploy
```

## 🌐 Acceso a la aplicación

Una vez desplegado, tu aplicación estará disponible en:
- **URL de Firebase**: `https://your-project.firebaseapp.com`
- **URL personalizada**: Si configuraste un dominio personalizado

## 🔧 Comandos útiles

```bash
# Desplegar solo funciones
npm run deploy:functions

# Desplegar solo hosting
npm run deploy:hosting

# Ver logs de funciones
npm run logs

# Ver logs en tiempo real
firebase functions:log
```

## 📱 Verificar despliegue

1. Abre tu navegador y visita la URL de tu proyecto
2. Prueba todas las páginas principales:
   - Página de inicio: `/`
   - Evaluación: `/evaluacion`
   - Resultados: `/resultados`
   - Versiones: `/versiones`
3. Verifica que el formulario de evaluación funcione correctamente
4. Comprueba que los gráficos se muestren correctamente

## 🎯 ¡Listo!

Tu aplicación Next.js está ahora desplegada en Firebase Hosting y accesible globalmente.