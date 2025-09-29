// Configuración de plazos según el DS 115-2025-PCM
export interface ComplianceDeadline {
  id: string;
  organizationType: string;
  description: string;
  deadline: Date; // Fecha límite de cumplimiento
  priority: 'alta' | 'media' | 'baja';
  requirements: string[];
}

export const complianceDeadlines: ComplianceDeadline[] = [
  {
    id: "sector_publico_central",
    organizationType: "Sector Público - Gobierno Central",
    description: "Organismos públicos del gobierno central y ministerios",
    deadline: new Date('2026-09-09'), // 1 año desde la publicación (09/09/2025 + 1 año)
    priority: 'alta',
    requirements: [
      "Registro obligatorio de todos los sistemas de IA",
      "Evaluaciones de impacto previas a la implementación",
      "Implementación de mecanismos de transparencia",
      "Establecimiento de canales para derechos ciudadanos",
      "Medidas de seguridad y protección de datos",
      "Sistemas de supervisión interna",
      "Documentación completa de cumplimiento",
      "Capacitación obligatoria del personal",
      "Gestión de riesgos específica"
    ]
  },
  {
    id: "sector_publico_regional_local",
    organizationType: "Sector Público - Gobiernos Regionales y Locales",
    description: "Gobiernos regionales, municipales y entidades descentralizadas",
    deadline: new Date('2027-03-09'), // 1.5 años desde la publicación (09/09/2025 + 1.5 años)
    priority: 'alta',
    requirements: [
      "Registro de sistemas de IA de alto riesgo",
      "Evaluaciones de impacto para sistemas críticos",
      "Transparencia en sistemas de decisión automatizada",
      "Mecanismos básicos para derechos ciudadanos",
      "Medidas de seguridad adecuadas",
      "Supervisión periódica de sistemas",
      "Documentación de cumplimiento esencial",
      "Capacitación del personal involucrado",
      "Gestión básica de riesgos"
    ]
  },
  {
    id: "sector_privado_grandes",
    organizationType: "Sector Privado - Grandes Empresas",
    description: "Empresas privadas con más de 500 trabajadores o facturación anual superior a 1500 UIT",
    deadline: new Date('2027-09-09'), // 2 años desde la publicación (09/09/2025 + 2 años)
    priority: 'media',
    requirements: [
      "Registro de sistemas de IA de alto riesgo",
      "Evaluaciones de impacto para sistemas relevantes",
      "Transparencia en interfaces de usuario",
      "Canales para atención de derechos ciudadanos",
      "Medidas de seguridad según riesgo",
      "Mecanismos de supervisión interna",
      "Documentación de procesos críticos",
      "Capacitación específica por roles",
      "Gestión de riesgos aplicada"
    ]
  },
  {
    id: "sector_privado_medianas",
    organizationType: "Sector Privado - Medianas Empresas",
    description: "Empresas privadas entre 50 y 500 trabajadores",
    deadline: new Date('2028-09-09'), // 3 años desde la publicación (09/09/2025 + 3 años)
    priority: 'media',
    requirements: [
      "Registro de sistemas de IA críticos",
      "Evaluaciones de impacto básicas",
      "Información básica sobre uso de IA",
      "Procedimientos para solicitudes ciudadanas",
      "Medidas de seguridad fundamentales",
      "Revisiones periódicas internas",
      "Documentación esencial",
      "Capacitación básica del personal",
      "Identificación de riesgos principales"
    ]
  },
  {
    id: "sector_privado_pequenas",
    organizationType: "Sector Privado - Pequeñas Empresas",
    description: "Empresas privadas con menos de 50 trabajadores",
    deadline: new Date('2029-09-09'), // 4 años desde la publicación (09/09/2025 + 4 años)
    priority: 'baja',
    requirements: [
      "Registro voluntario de sistemas de IA",
      "Evaluación simplificada de impacto",
      "Información sobre uso de IA cuando sea requerido",
      "Canales básicos de comunicación",
      "Medidas básicas de seguridad",
      "Autoevaluaciones periódicas",
      "Documentación mínima",
      "Sensibilización del personal",
      "Identificación básica de riesgos"
    ]
  }
];

// Función para calcular el tiempo restante hasta una fecha límite
export function calculateTimeRemaining(deadline: Date): {
  days: number;
  months: number;
  years: number;
  totalDays: number;
  isOverdue: boolean;
  formattedText: string;
} {
  const now = new Date();
  const diffTime = deadline.getTime() - now.getTime();
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  
  const isOverdue = diffDays < 0;
  const absoluteDays = Math.abs(diffDays);
  
  const years = Math.floor(absoluteDays / 365);
  const remainingDays = absoluteDays % 365;
  const months = Math.floor(remainingDays / 30);
  const days = remainingDays % 30;
  
  let formattedText = '';
  if (isOverdue) {
    formattedText = `Vencido hace ${years > 0 ? `${years} año${years > 1 ? 's' : ''}, ` : ''}${months > 0 ? `${months} mes${months > 1 ? 'es' : ''}, ` : ''}${days} día${days !== 1 ? 's' : ''}`;
  } else {
    formattedText = `${years > 0 ? `${years} año${years > 1 ? 's' : ''}, ` : ''}${months > 0 ? `${months} mes${months > 1 ? 'es' : ''}, ` : ''}${days} día${days !== 1 ? 's' : ''} restantes`;
  }
  
  return {
    days: isOverdue ? -days : days,
    months: isOverdue ? -months : months,
    years: isOverdue ? -years : years,
    totalDays: diffDays,
    isOverdue,
    formattedText
  };
}

// Función para determinar el tipo de organización basado en respuestas específicas
export function determineOrganizationType(responses: Record<string, number>): string {
  // Lógica para determinar el tipo de organización basada en respuestas clave
  
  // Preguntas clave para clasificación
  const sectorResp = responses['organizacion_sector'] || 0;
  const trabajadoresResp = responses['organizacion_trabajadores'] || 0;
  const facturacionResp = responses['organizacion_facturacion'] || 0;
  const actividadResp = responses['organizacion_tipo_actividad'] || 0;
  
  // Lógica de clasificación según DS 115-2025-PCM
  
  // 1. Determinar sector (público vs privado)
  if (sectorResp === 1) {
    // Sector Público - Gobierno Central, Ministerios, Organismos Públicos
    
    // Para gobierno central, el plazo es siempre 1 año independientemente del tamaño
    return "sector_publico_central";
    
  } else if (sectorResp === 2) {
    // Sector Público - Gobiernos Regionales, Locales y Entidades Descentralizadas
    
    // Para gobiernos regionales y locales, el plazo es siempre 1.5 años
    return "sector_publico_regional_local";
    
  } else if (sectorResp === 3) {
    // Sector Privado - Empresas y Organizaciones Privadas
    
    // Determinar tamaño según número de trabajadores y facturación
    // Según DS 115-2025-PCM, se considera el criterio más favorable para la organización
    
    if (trabajadoresResp === 5 || facturacionResp === 5) {
      // Grandes Empresas (más de 500 trabajadores o más de 1500 UIT) - 2 años
      return "sector_privado_grandes";
    } else if (trabajadoresResp === 4 || facturacionResp === 4 || trabajadoresResp === 3 || facturacionResp === 3) {
      // Medianas Empresas (entre 50 y 500 trabajadores o entre 850 y 2500 UIT) - 3 años
      return "sector_privado_medianas";
    } else {
      // Pequeñas Empresas (menos de 50 trabajadores o menos de 850 UIT) - 4 años
      return "sector_privado_pequenas";
    }
  }
  
  // Valor por defecto si no hay suficientes respuestas
  return "sector_privado_medianas";
}

// Función para obtener los requisitos específicos según el tipo de organización
export function getSpecificRequirements(organizationType: string): string[] {
  const deadline = complianceDeadlines.find(d => d.id === organizationType);
  return deadline ? deadline.requirements : [];
}

// Función para obtener la fecha límite según el tipo de organización
export function getDeadlineByOrganizationType(organizationType: string): Date | null {
  const deadline = complianceDeadlines.find(d => d.id === organizationType);
  return deadline ? deadline.deadline : null;
}

// Función para obtener información detallada de la clasificación
export function getClassificationDetails(responses: Record<string, number>): {
  organizationType: string;
  organizationLabel: string;
  deadline: Date;
  timeRemaining: ReturnType<typeof calculateTimeRemaining>;
  requirements: string[];
  priority: 'alta' | 'media' | 'baja';
  classificationBasis: string[];
} {
  const orgType = determineOrganizationType(responses);
  const deadlineInfo = complianceDeadlines.find(d => d.id === orgType);
  
  if (!deadlineInfo) {
    throw new Error(`Tipo de organización no encontrado: ${orgType}`);
  }
  
  const timeRemaining = calculateTimeRemaining(deadlineInfo.deadline);
  
  // Generar explicación de la clasificación
  const classificationBasis = generateClassificationBasis(responses, orgType);
  
  return {
    organizationType: orgType,
    organizationLabel: deadlineInfo.organizationType,
    deadline: deadlineInfo.deadline,
    timeRemaining,
    requirements: deadlineInfo.requirements,
    priority: deadlineInfo.priority,
    classificationBasis
  };
}

// Función para generar la explicación de la clasificación
function generateClassificationBasis(responses: Record<string, number>, orgType: string): string[] {
  const basis: string[] = [];
  
  const sectorResp = responses['organizacion_sector'] || 0;
  const trabajadoresResp = responses['organizacion_trabajadores'] || 0;
  const facturacionResp = responses['organizacion_facturacion'] || 0;
  const actividadResp = responses['organizacion_tipo_actividad'] || 0;
  
  // Explicación según el sector
  if (sectorResp === 1) {
    basis.push("Sector Público: Gobierno Central, Ministerios u Organismos Públicos");
    basis.push("Plazo establecido: 1 año (9 de septiembre de 2026)");
  } else if (sectorResp === 2) {
    basis.push("Sector Público: Gobiernos Regionales, Locales y Entidades Descentralizadas");
    basis.push("Plazo establecido: 1.5 años (9 de marzo de 2027)");
  } else if (sectorResp === 3) {
    basis.push("Sector Privado: Empresas y Organizaciones Privadas");
    
    // Explicación según tamaño
    if (orgType === "sector_privado_grandes") {
      basis.push("Gran empresa: más de 500 trabajadores o facturación superior a 1500 UIT");
      basis.push("Plazo establecido: 2 años (9 de septiembre de 2027)");
    } else if (orgType === "sector_privado_medianas") {
      basis.push("Mediana empresa: entre 50 y 500 trabajadores o facturación entre 850 y 2500 UIT");
      basis.push("Plazo establecido: 3 años (9 de septiembre de 2028)");
    } else if (orgType === "sector_privado_pequenas") {
      basis.push("Pequeña empresa: menos de 50 trabajadores o facturación inferior a 850 UIT");
      basis.push("Plazo establecido: 4 años (9 de septiembre de 2029)");
    }
  }
  
  // Agregar información específica si está disponible
  if (trabajadoresResp > 0) {
    const trabajadoresLabels = [
      "", "Menos de 10 trabajadores", "Entre 10 y 49 trabajadores",
      "Entre 50 y 199 trabajadores", "Entre 200 y 500 trabajadores", "Más de 500 trabajadores"
    ];
    basis.push(`Número de trabajadores: ${trabajadoresLabels[trabajadoresResp]}`);
  }
  
  if (facturacionResp > 0) {
    const facturacionLabels = [
      "", "Hasta 150 UIT", "Entre 150 y 850 UIT",
      "Entre 850 y 1500 UIT", "Entre 1500 y 2500 UIT", "Más de 2500 UIT"
    ];
    basis.push(`Facturación anual: ${facturacionLabels[facturacionResp]}`);
  }
  
  return basis;
}

// Función para verificar si una organización requiere medidas adicionales según su actividad
export function requiresAdditionalMeasures(responses: Record<string, number>): boolean {
  const actividadResp = responses['organizacion_tipo_actividad'] || 0;
  
  // Actividades que pueden requerir medidas adicionales
  const sensitiveActivities = [2, 3, 4]; // Servicios Financieros, Salud, Educación
  
  return sensitiveActivities.includes(actividadResp);
}

// Función para obtener medidas adicionales recomendadas según la actividad
export function getAdditionalMeasures(responses: Record<string, number>): string[] {
  const actividadResp = responses['organizacion_tipo_actividad'] || 0;
  const measures: string[] = [];
  
  switch (actividadResp) {
    case 2: // Servicios Financieros y Seguros
      measures.push(
        "Evaluaciones de impacto específicas para sistemas de IA en decisiones crediticias",
        "Mecanismos de supervisión reforzados para prevención de sesgos",
        "Transparencia adicional en algoritmos de evaluación de riesgo",
        "Protección de datos financieros reforzada"
      );
      break;
    case 3: // Salud y Servicios Sociales
      measures.push(
        "Evaluaciones de impacto obligatorias para sistemas de IA en diagnóstico",
        "Validación clínica de sistemas de IA en salud",
        "Protección de datos de salud reforzada",
        "Mecanismos de supervisión médica para decisiones automatizadas"
      );
      break;
    case 4: // Educación
      measures.push(
        "Evaluaciones de impacto para sistemas de IA en evaluación educativa",
        "Transparencia en sistemas de recomendación educativa",
        "Protección de datos de estudiantes",
        "Supervisión pedagógica de sistemas automatizados"
      );
      break;
  }
  
  return measures;
}