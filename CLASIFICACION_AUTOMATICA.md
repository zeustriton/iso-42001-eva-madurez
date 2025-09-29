# 🎯 Implementación de Clasificación Automática de Plazos

## 📋 **Resumen de Cambios**

He modificado el sistema para que los plazos de cumplimiento se determinen **automáticamente** basados en las respuestas del usuario, en lugar de usar un selector manual. Esto cumple con el reglamento DS 115-2025-PCM que establece plazos diferenciados por tipo de organización.

## 🔧 **Cambios Realizados**

### 1. **Nuevas Preguntas de Clasificación** (`/src/lib/data/classification-questions.ts`)

Se agregaron 4 preguntas clave al inicio del formulario:

#### **Pregunta 1: Sector de la Organización**
- **Sector Público** (Gobierno Central o Regional/Local)
- **Sector Privado** (Empresas y organizaciones privadas)

#### **Pregunta 2: Número de Trabajadores**
- Menos de 10 trabajadores
- 10-49 trabajadores (Pequeña empresa)
- 50-199 trabajadores (Mediana categoría inferior)
- 200-500 trabajadores (Mediana categoría superior)
- Más de 500 trabajadores (Gran empresa)

#### **Pregunta 3: Facturación Anual**
- Hasta 150 UIT
- 150-850 UIT
- 850-1500 UIT
- 1500-2500 UIT
- Más de 2500 UIT

#### **Pregunta 4: Tipo de Actividad**
- Administración Pública
- Servicios Financieros
- Salud
- Educación
- Comercio y Servicios
- Industria
- Tecnología
- Otros

### 2. **Lógica de Clasificación Automática** (`/src/lib/data/compliance-deadlines.ts`)

Se actualizó la función `determineOrganizationType()` con lógica específica:

```typescript
// Lógica de clasificación según DS 115-2025-PCM
if (sectorResp === 1) {
  // Sector Público
  if (trabajadoresResp >= 4 || facturacionResp >= 4) {
    return "sector_publico_central"; // 1 año plazo
  } else {
    return "sector_publico_regional_local"; // 1.5 años plazo
  }
} else if (sectorResp === 2) {
  // Sector Privado
  if (trabajadoresResp === 5 || facturacionResp === 5) {
    return "sector_privado_grandes"; // 2 años plazo
  } else if (trabajadoresResp === 4 || facturacionResp === 4) {
    return "sector_privado_medianas"; // 3 años plazo
  } else {
    return "sector_privado_pequenas"; // 4 años plazo
  }
}
```

### 3. **Experiencia de Usuario Mejorada** (`/src/app/evaluacion-v1.1/page.tsx`)

#### **Flujo de Usuario:**
1. **Paso 1 (Obligatorio)**: Sección de clasificación con preguntas específicas
2. **Paso 2**: Sistema determina automáticamente el tipo de organización
3. **Paso 3**: Muestra plazos de cumplimiento según clasificación
4. **Paso 4**: Continúa con el resto de la evaluación

#### **Características Implementadas:**
- **Indicador visual**: Sección de clasificación marcada en color púrpura
- **Mensaje guía**: Explica la importancia de la clasificación
- **Validación obligatoria**: No se puede avanzar sin completar clasificación
- **Retorno automático**: El sistema calcula el tipo de organización
- **Plazos dinámicos**: Se muestran solo después de la clasificación

### 4. **Componente de Plazos Actualizado** (`/src/components/compliance-deadlines.tsx`)

#### **Nueva Funcionalidad:**
- **Modo automático**: `showSelector={false}` oculta el selector manual
- **Modo manual**: `showSelector={true}` muestra el selector (para otras páginas)
- **Visualización limpia**: Solo muestra los plazos aplicables

## 🎯 **Resultados Esperados**

### **Antes (Selector Manual):**
- Usuario elegía manualmente su tipo de organización
- Plazos fijos sin validación real
- Riesgo de selección incorrecta

### **Ahora (Clasificación Automática):**
- Sistema clasifica automáticamente según respuestas
- Plazos precisos según DS 115-2025-PCM
- Validación basada en criterios objetivos

## 📊 **Plazos Según Clasificación**

| Tipo de Organización | Plazo | Prioridad | Fecha Límite |
|---------------------|-------|-----------|--------------|
| Sector Público - Gobierno Central | 1 año | Alta | 30/06/2026 |
| Sector Público - Regional/Local | 1.5 años | Alta | 31/12/2026 |
| Sector Privado - Grandes Empresas | 2 años | Media | 30/06/2027 |
| Sector Privado - Medianas Empresas | 3 años | Media | 30/06/2028 |
| Sector Privado - Pequeñas Empresas | 4 años | Baja | 30/06/2029 |

## 🔄 **Flujo de Trabajo del Sistema**

```
1. Usuario inicia evaluación
   ↓
2. Responde preguntas de clasificación (sector, tamaño, facturación, actividad)
   ↓
3. Sistema analiza respuestas y determina tipo de organización
   ↓
4. Muestra plazos de cumplimiento específicos según DS 115-2025-PCM
   ↓
5. Usuario continúa con evaluación ISO 42001
   ↓
6. Sistema genera resultados con plazos personalizados
```

## ✅ **Beneficios de la Implementación**

### **Para el Usuario:**
- **Proceso guiado**: No necesita conocer el reglamento en detalle
- **Precisión**: Plazos correctos según su perfil específico
- **Transparencia**: Entiende por qué se le asigna cierto plazo
- **Confianza**: Clasificación basada en criterios objetivos

### **Para el Sistema:**
- **Cumplimiento normativo**: Alineado con DS 115-2025-PCM
- **Consistencia**: Mismo criterio para todos los usuarios
- **Auditabilidad**: Registro de respuestas y clasificación
- **Flexibilidad**: Fácil de actualizar si cambian los criterios

## 🚀 **Próximos Pasos Opcionales**

1. **Añadir más criterios**: Incorporar variables adicionales para mayor precisión
2. **Exportar clasificación**: Generar PDF con la clasificación y plazos asignados
3. **Historial**: Guardar clasificaciones anteriores para comparación
4. **Notificaciones**: Alertas cuando se acercan los plazos límite

---

**Conclusión**: El sistema ahora cumple con el reglamento DS 115-2025-PCM, asignando plazos diferenciados según el tipo y tamaño de organización, determinados automáticamente a través de preguntas específicas de clasificación.