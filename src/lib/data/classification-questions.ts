// Preguntas de clasificación de organización para determinar plazos según DS 115-2025-PCM
export interface ClassificationQuestion {
  id: string;
  section: string;
  question: string;
  description: string;
  type: string;
  options: Array<{
    value: number;
    label: string;
    explanation?: string;
  }>;
  framework: string;
  legalReference?: string;
  isClassification: boolean; // Identifica preguntas de clasificación
}

export const classificationQuestions: ClassificationQuestion[] = [
  {
    id: "organizacion_sector",
    section: "Clasificación de Organización",
    question: "¿A qué sector pertenece su organización?",
    description: "Esta pregunta ayuda a determinar el marco normativo y plazos aplicables según el DS 115-2025-PCM.",
    type: "single",
    framework: "DS 115-2025-PCM",
    isClassification: true,
    options: [
      { 
        value: 1, 
        label: "Sector Público - Gobierno Central, Ministerios, Organismos Públicos",
        explanation: "Incluye ministerios, organismos públicos descentralizados y entidades del gobierno central"
      },
      { 
        value: 2, 
        label: "Sector Público - Gobiernos Regionales, Locales y Entidades Descentralizadas",
        explanation: "Incluye gobiernos regionales, municipalidades y entidades descentralizadas autónomas"
      },
      { 
        value: 3, 
        label: "Sector Privado - Empresas y Organizaciones Privadas",
        explanation: "Incluye empresas comerciales, industriales y organizaciones privadas sin fines de lucro"
      }
    ]
  },
  {
    id: "organizacion_trabajadores",
    section: "Clasificación de Organización",
    question: "¿Cuántos trabajadores tiene aproximadamente su organización?",
    description: "El número de trabajadores es un factor clave para determinar los plazos de cumplimiento según el reglamento.",
    type: "single",
    framework: "DS 115-2025-PCM",
    isClassification: true,
    options: [
      { 
        value: 1, 
        label: "Menos de 10 trabajadores",
        explanation: "Microempresa o pequeña organización"
      },
      { 
        value: 2, 
        label: "Entre 10 y 49 trabajadores",
        explanation: "Pequeña empresa según legislación peruana"
      },
      { 
        value: 3, 
        label: "Entre 50 y 199 trabajadores",
        explanation: "Mediana empresa categoría inferior"
      },
      { 
        value: 4, 
        label: "Entre 200 y 500 trabajadores",
        explanation: "Mediana empresa categoría superior"
      },
      { 
        value: 5, 
        label: "Más de 500 trabajadores",
        explanation: "Gran empresa según criterios del DS 115-2025-PCM"
      }
    ]
  },
  {
    id: "organizacion_facturacion",
    section: "Clasificación de Organización",
    question: "¿Cuál es la facturación anual aproximada de su organización?",
    description: "La facturación anual ayuda a determinar el tamaño y categoría de la organización para los plazos reglamentarios.",
    type: "single",
    framework: "DS 115-2025-PCM",
    isClassification: true,
    options: [
      { 
        value: 1, 
        label: "Hasta 150 UIT (Unidad Impositiva Tributaria)",
        explanation: "Microempresa o pequeña facturación"
      },
      { 
        value: 2, 
        label: "Entre 150 y 850 UIT",
        explanation: "Pequeña empresa según facturación"
      },
      { 
        value: 3, 
        label: "Entre 850 y 1500 UIT",
        explanation: "Mediana empresa categoría inferior"
      },
      { 
        value: 4, 
        label: "Entre 1500 y 2500 UIT",
        explanation: "Mediana empresa categoría superior"
      },
      { 
        value: 5, 
        label: "Más de 2500 UIT",
        explanation: "Gran empresa según criterios del DS 115-2025-PCM"
      }
    ]
  },
  {
    id: "organizacion_tipo_actividad",
    section: "Clasificación de Organización",
    question: "¿Cuál es el tipo principal de actividad de su organización?",
    description: "Esta información ayuda a identificar si su organización tiene obligaciones específicas adicionales.",
    type: "single",
    framework: "DS 115-2025-PCM",
    isClassification: true,
    options: [
      { 
        value: 1, 
        label: "Administración Pública y Gobierno",
        explanation: "Entidades gubernamentales y administración pública"
      },
      { 
        value: 2, 
        label: "Servicios Financieros y Seguros",
        explanation: "Bancos, aseguradoras, financieras y servicios financieros"
      },
      { 
        value: 3, 
        label: "Salud y Servicios Sociales",
        explanation: "Hospitales, clínicas, farmacias y servicios de salud"
      },
      { 
        value: 4, 
        label: "Educación",
        explanation: "Instituciones educativas y centros de formación"
      },
      { 
        value: 5, 
        label: "Comercio y Servicios",
        explanation: "Actividades comerciales, turismo y servicios diversos"
      },
      { 
        value: 6, 
        label: "Industria y Manufactura",
        explanation: "Producción industrial, manufactura y transformación"
      },
      { 
        value: 7, 
        label: "Tecnología y Telecomunicaciones",
        explanation: "Empresas de tecnología, software y telecomunicaciones"
      },
      { 
        value: 8, 
        label: "Otros",
        explanation: "Otras actividades no especificadas anteriormente"
      }
    ]
  }
];

// Función para obtener las preguntas de clasificación
export function getClassificationQuestions(): ClassificationQuestion[] {
  return classificationQuestions;
}

// Función para verificar si todas las preguntas de clasificación han sido respondidas
export function areClassificationQuestionsComplete(responses: Record<string, number>): boolean {
  const classificationIds = classificationQuestions.map(q => q.id);
  return classificationIds.every(id => responses[id] !== undefined);
}