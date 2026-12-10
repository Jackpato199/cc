import {
  CaseStudyPreset,
  CoipInfraction,
  ControlEntity,
  QuizQuestion,
} from '../types/coip';

export const DEFAULT_SBU_USD = 470;

export const CONTROL_ENTITIES: ControlEntity[] = [
  {
    id: 'AMT_UIO',
    name: 'Agencia Metropolitana de Tránsito (AMT)',
    shortName: 'AMT Quito',
    jurisdiction: 'Distrito Metropolitano de Quito',
  },
  {
    id: 'ATM_GYE',
    name: 'Agencia de Tránsito y Movilidad (ATM)',
    shortName: 'ATM Guayaquil',
    jurisdiction: 'Cantón Guayaquil',
  },
  {
    id: 'CTE',
    name: 'Comisión de Tránsito del Ecuador (CTE)',
    shortName: 'CTE Nacional',
    jurisdiction: 'Red Vial Estatal / Provincias delegadas',
  },
  {
    id: 'ANT',
    name: 'Agencia Nacional de Tránsito / Policía Nacional',
    shortName: 'ANT / PN',
    jurisdiction: 'Jurisdicción Nacional',
  },
  {
    id: 'EMOV_CUE',
    name: 'Empresa Pública de Movilidad (EMOV EP)',
    shortName: 'EMOV Cuenca',
    jurisdiction: 'Cantón Cuenca',
  },
  {
    id: 'MOVIDELNOR',
    name: 'Empresa Pública de Movilidad del Norte',
    shortName: 'MOVIDELNOR',
    jurisdiction: 'Mancomunidad Norte del Ecuador',
  },
];

export const ECUADOR_PROVINCES: { name: string; plateLetter: string; capital: string }[] = [
  { name: 'Pichincha', plateLetter: 'P', capital: 'Quito' },
  { name: 'Guayas', plateLetter: 'G', capital: 'Guayaquil' },
  { name: 'Azuay', plateLetter: 'A', capital: 'Cuenca' },
  { name: 'Manabí', plateLetter: 'M', capital: 'Portoviejo' },
  { name: 'Tungurahua', plateLetter: 'T', capital: 'Ambato' },
  { name: 'El Oro', plateLetter: 'O', capital: 'Machala' },
  { name: 'Imbabura', plateLetter: 'I', capital: 'Ibarra' },
  { name: 'Loja', plateLetter: 'L', capital: 'Loja' },
  { name: 'Los Ríos', plateLetter: 'R', capital: 'Babahoyo' },
  { name: 'Esmeraldas', plateLetter: 'E', capital: 'Esmeraldas' },
  { name: 'Chimborazo', plateLetter: 'H', capital: 'Riobamba' },
  { name: 'Santo Domingo de los Tsáchilas', plateLetter: 'J', capital: 'Santo Domingo' },
  { name: 'Cotopaxi', plateLetter: 'X', capital: 'Latacunga' },
  { name: 'Santa Elena', plateLetter: 'Y', capital: 'Santa Elena' },
  { name: 'Carchi', plateLetter: 'C', capital: 'Tulcán' },
  { name: 'Cañar', plateLetter: 'U', capital: 'Azogues' },
  { name: 'Bolívar', plateLetter: 'B', capital: 'Guaranda' },
  { name: 'Sucumbíos', plateLetter: 'K', capital: 'Nueva Loja' },
  { name: 'Orellana', plateLetter: 'Q', capital: 'Francisco de Orellana' },
  { name: 'Napo', plateLetter: 'N', capital: 'Tena' },
  { name: 'Pastaza', plateLetter: 'S', capital: 'Puyo' },
  { name: 'Morona Santiago', plateLetter: 'V', capital: 'Macas' },
  { name: 'Zamora Chinchipe', plateLetter: 'Z', capital: 'Zamora' },
  { name: 'Galápagos', plateLetter: 'W', capital: 'Puerto Baquerizo Moreno' },
];

export const LICENSE_TYPES = [
  { code: 'B', label: 'Tipo B — Automóviles y camionetas particulares' },
  { code: 'A', label: 'Tipo A — Motocicletas y ciclomotores' },
  { code: 'F', label: 'Tipo F — Automotores adaptados (discapacidad)' },
  { code: 'C', label: 'Tipo C — Taxis convencionales, ejecutivos y camionetas livianas' },
  { code: 'C1', label: 'Tipo C1 — Vehículos policiales, ambulancias y rescate' },
  { code: 'D', label: 'Tipo D — Transporte de pasajeros (intracantonal, interprovincial)' },
  { code: 'E', label: 'Tipo E — Camiones pesados y extrapesados' },
  { code: 'G', label: 'Tipo G — Maquinaria agrícola y equipo caminero' },
  { code: 'A1', label: 'Tipo A1 — Mototaxis o tricimotos de carga' },
  { code: 'SIN', label: 'Sin licencia / No posee título habilitante' },
];

export const COIP_INFRACTIONS: CoipInfraction[] = [
  // ESPECIALES (Arts. 383 - 385)
  {
    id: 'coip-383',
    article: 'Art. 383',
    numeral: 'Inc. 1',
    classLabel: 'Especial',
    title: 'Conducción de vehículo con llantas en mal estado',
    legalText:
      'La persona que conduzca un vehículo cuyas llantas se encuentren lisas o en mal estado, será sancionada con pena privativa de libertad de cinco a quince días y disminución de cinco puntos en la licencia de conducir.',
    sbuPercentage: 0,
    pointsDeducted: 5,
    prisonDays: 5,
    prisonRangeLabel: '5 a 15 días (transporte público: el doble)',
    vehicleRetention: true,
    retentionNote: 'Retención del vehículo hasta superar la causa de la infracción.',
    keywords: ['llantas', 'neumáticos', 'lisas', 'mal estado', 'labrado', '383'],
    exampleScenario:
      'Vehículo circula con labrado inferior a 1,6 mm exigido por la norma técnica en eje delantero.',
  },
  {
    id: 'coip-384',
    article: 'Art. 384',
    numeral: 'Único',
    classLabel: 'Especial',
    title: 'Conducción bajo efecto de sustancias estupefacientes o psicotrópicas',
    legalText:
      'La persona que conduzca un vehículo bajo los efectos de sustancias estupefacientes, psicotrópicas o preparados que las contengan, será sancionada con reducción de quince puntos de su licencia de conducir y treinta días de privación de libertad.',
    sbuPercentage: 0,
    pointsDeducted: 15,
    prisonDays: 30,
    vehicleRetention: true,
    retentionNote: 'Aprehensión del vehículo por veinticuatro horas.',
    keywords: ['drogas', 'estupefacientes', 'psicotrópicas', 'sustancias', '384'],
    exampleScenario:
      'Conductor da positivo en prueba toxicológica de campo y valoración psicosomática.',
  },
  {
    id: 'coip-385-1',
    article: 'Art. 385',
    numeral: 'Num. 1',
    classLabel: 'Especial',
    title: 'Conducción en estado de embriaguez (0,3 a 0,8 g/l)',
    legalText:
      'Si el nivel de alcohol por litro de sangre es de 0,3 a 0,8 gramos, se aplicará multa de un salario básico unificado, pérdida de cinco puntos en su licencia de conducir y cinco días de privación de libertad.',
    sbuPercentage: 100,
    pointsDeducted: 5,
    prisonDays: 5,
    vehicleRetention: true,
    retentionNote: 'Aprehensión del vehículo por veinticuatro horas.',
    requiresAlcoholInput: true,
    keywords: ['alcohol', 'embriaguez', 'ebrio', 'alcohotest', '385'],
    exampleScenario:
      'Prueba de alcoholemia registra 0,52 g/l de alcohol en sangre en operativo nocturno.',
  },
  {
    id: 'coip-385-2',
    article: 'Art. 385',
    numeral: 'Num. 2',
    classLabel: 'Especial',
    title: 'Conducción en estado de embriaguez (>0,8 hasta 1,2 g/l)',
    legalText:
      'Si el nivel de alcohol por litro de sangre es mayor de 0,8 hasta 1,2 gramos, se aplicará multa de dos salarios básicos unificados, pérdida de diez puntos en su licencia de conducir y quince días de privación de libertad.',
    sbuPercentage: 200,
    sbuMultiplier: 2,
    pointsDeducted: 10,
    prisonDays: 15,
    vehicleRetention: true,
    retentionNote: 'Aprehensión del vehículo por veinticuatro horas.',
    requiresAlcoholInput: true,
    keywords: ['alcohol', 'embriaguez', 'alcoholemia', '385'],
    exampleScenario:
      'Conductor particular presenta 1,04 g/l en prueba de alcohotest practicada en retén.',
  },
  {
    id: 'coip-385-3',
    article: 'Art. 385',
    numeral: 'Num. 3',
    classLabel: 'Especial',
    title: 'Conducción en estado de embriaguez (mayor a 1,2 g/l)',
    legalText:
      'Si el nivel de alcohol por litro de sangre supera los 1,2 gramos, se aplicará multa de tres salarios básicos unificados, la suspensión de la licencia por sesenta días y treinta días de privación de libertad.',
    sbuPercentage: 300,
    sbuMultiplier: 3,
    pointsDeducted: 0,
    prisonDays: 30,
    licenseSuspensionDays: 60,
    vehicleRetention: true,
    retentionNote: 'Aprehensión del vehículo por 24 horas y suspensión de licencia por 60 días.',
    requiresAlcoholInput: true,
    keywords: ['alcohol', 'embriaguez', 'suspensión', '385'],
    exampleScenario:
      'Conductor registra 1,45 g/l en prueba de alcoholemia tras control preventivo.',
  },

  // PRIMERA CLASE (Art. 386)
  {
    id: 'coip-386-1',
    article: 'Art. 386',
    numeral: 'Inc. 1, Num. 1',
    classLabel: 'Primera Clase',
    title: 'Conducir sin haber obtenido licencia',
    legalText:
      'La persona que conduzca sin haber obtenido licencia será sancionada con pena privativa de libertad de tres días, multa de un salario básico unificado; en el caso de no haber obtenido licencia no se aplicará la reducción de puntos.',
    sbuPercentage: 100,
    pointsDeducted: 0,
    prisonDays: 3,
    vehicleRetention: true,
    retentionNote: 'El vehículo será detenido y solo será devuelto cuando se cancele la multa y acuda un conductor autorizado.',
    keywords: ['sin licencia', 'primera clase', '386', 'título habilitante'],
    exampleScenario:
      'Conductor interceptado en control vial admite nunca haber tramitado licencia de conducir.',
  },
  {
    id: 'coip-386-2',
    article: 'Art. 386',
    numeral: 'Inc. 1, Num. 2',
    classLabel: 'Primera Clase',
    title: 'Faltar de obra a la autoridad o agente de tránsito',
    legalText:
      'La o el conductor que falte de obra a la autoridad o agente de tránsito será sancionado con pena privativa de libertad de tres días, multa de un salario básico unificado y reducción de diez puntos en su licencia.',
    sbuPercentage: 100,
    pointsDeducted: 10,
    prisonDays: 3,
    vehicleRetention: false,
    keywords: ['agresión', 'faltar de obra', 'agente', 'autoridad', '386'],
    exampleScenario:
      'Conductor agrede físicamente o empuja al agente civil durante procedimiento de control.',
  },
  {
    id: 'coip-386-3',
    article: 'Art. 386',
    numeral: 'Inc. 1, Num. 3',
    classLabel: 'Primera Clase',
    title: 'Exceder límites de velocidad fuera del rango moderado',
    legalText:
      'La o el conductor que con un vehículo automotor exceda los límites de velocidad fuera del rango moderado, establecido en el reglamento correspondiente, será sancionado con tres días de privación de libertad, multa de un salario básico unificado y reducción de diez puntos.',
    sbuPercentage: 100,
    pointsDeducted: 10,
    prisonDays: 3,
    vehicleRetention: false,
    requiresSpeedInputs: true,
    keywords: ['velocidad', 'radar', 'fotorradar', 'exceso', 'fuera de rango', '386'],
    exampleScenario:
      'Automóvil captado a 112 km/h en zona urbana donde el límite es 50 km/h (rango moderado hasta 60 km/h).',
  },
  {
    id: 'coip-386-inc2',
    article: 'Art. 386',
    numeral: 'Inc. 2, Num. 1',
    classLabel: 'Primera Clase',
    title: 'Prestar servicio de transporte sin título habilitante',
    legalText:
      'Quien conduzca un vehículo de transporte con una licencia de categoría diferente o preste servicio de transporte de pasajeros o carga sin contar con el título habilitante correspondiente será sancionado con multa de dos salarios básicos, reducción de diez puntos y retención mínima de siete días.',
    sbuPercentage: 200,
    sbuMultiplier: 2,
    pointsDeducted: 10,
    prisonDays: 0,
    vehicleRetention: true,
    retentionNote: 'Retención del vehículo por un plazo mínimo de siete días.',
    keywords: ['transporte informal', 'pirata', 'título habilitante', 'carga', '386'],
    exampleScenario:
      'Vehículo particular realizando traslado remunerado de pasajeros sin permiso de operación.',
  },

  // SEGUNDA CLASE (Art. 387)
  {
    id: 'coip-387-1',
    article: 'Art. 387',
    numeral: 'Num. 1',
    classLabel: 'Segunda Clase',
    title: 'Ocasionar accidente con daños materiales menores a 2 SBU',
    legalText:
      'La o el conductor que ocasione un accidente de tránsito del que resulten solamente daños materiales, cuyos costos sean inferiores a dos salarios básicos unificados del trabajador en general, será sancionado con multa del cincuenta por ciento de un SBU y reducción de nueve puntos.',
    sbuPercentage: 50,
    pointsDeducted: 9,
    prisonDays: 0,
    vehicleRetention: false,
    keywords: ['accidente', 'choque', 'daños materiales', 'segunda clase', '387'],
    exampleScenario:
      'Colisión por alcance en intersección semaforizada con daños estimados en $650.',
  },
  {
    id: 'coip-387-2',
    article: 'Art. 387',
    numeral: 'Num. 2',
    classLabel: 'Segunda Clase',
    title: 'Conducir con licencia caducada, anulada, revocada o suspendida',
    legalText:
      'La persona que conduzca con licencia caducada, anulada, revocada o suspendida, la misma que deberá ser retirada inmediatamente por el agente de tránsito, será sancionada con multa del cincuenta por ciento de un SBU y reducción de nueve puntos en la licencia.',
    sbuPercentage: 50,
    pointsDeducted: 9,
    prisonDays: 0,
    vehicleRetention: false,
    retentionNote: 'Retiro inmediato del documento caducado o suspendido por el agente de tránsito.',
    keywords: ['licencia caducada', 'suspendida', 'revocada', 'vencida', '387'],
    exampleScenario:
      'Al verificar en el sistema ANT, la licencia tipo B del conductor caducó hace 4 meses.',
  },
  {
    id: 'coip-387-3',
    article: 'Art. 387',
    numeral: 'Num. 3',
    classLabel: 'Segunda Clase',
    title: 'Adolescente con permiso de conducción sin acompañante adulto',
    legalText:
      'La persona adolescente, mayor a dieciséis años, que posea un permiso de conducción que requiera compañía de un adulto que posea licencia y no cumpla con lo normado, será sancionada con multa del cincuenta por ciento de un SBU y reducción de nueve puntos.',
    sbuPercentage: 50,
    pointsDeducted: 9,
    prisonDays: 0,
    vehicleRetention: false,
    keywords: ['adolescente', 'permiso', 'menor', 'acompañante', '387'],
    exampleScenario:
      'Conductor de 17 años con permiso de aprendizaje circula solo sin tutor habilitado.',
  },

  // TERCERA CLASE (Art. 388)
  {
    id: 'coip-388-1',
    article: 'Art. 388',
    numeral: 'Num. 1',
    classLabel: 'Tercera Clase',
    title: 'Detener o estacionar en sitios que entrañen peligro',
    legalText:
      'La o el conductor que detenga o estacione vehículos en sitios o zonas que entrañen peligro, tales como: zonas de seguridad, curvas, puentes, ingresos y salidas de los mismos, túneles, así como el ingreso y salida de estos, zonas estrechas, de poca visibilidad, cruces de caminos, cambios de rasante, pendientes, o pasos a desnivel, sin tomar las medidas de seguridad señaladas en los reglamentos de tránsito.',
    sbuPercentage: 40,
    pointsDeducted: 7.5,
    prisonDays: 0,
    vehicleRetention: false,
    keywords: ['estacionar', 'peligro', 'curva', 'puente', 'túnel', '388'],
    exampleScenario:
      'Camioneta estacionada en carril derecho sobre puente vehicular sin triángulos ni luces de parqueo.',
  },
  {
    id: 'coip-388-2',
    article: 'Art. 388',
    numeral: 'Num. 2',
    classLabel: 'Tercera Clase',
    title: 'Causar daños o deterioro a la superficie de la vía pública',
    legalText:
      'La o el conductor que con un vehículo automotor o con los bienes que transporta, cause daños o deterioro a la superficie de la vía pública, será sancionado con multa del cuarenta por ciento de un SBU y reducción de siete punto cinco puntos.',
    sbuPercentage: 40,
    pointsDeducted: 7.5,
    prisonDays: 0,
    vehicleRetention: false,
    keywords: ['daños vía', 'calzada', 'deterioro', '388'],
    exampleScenario:
      'Vehículo pesado con carga metálica mal asegurada raspa y fractura la capa asfáltica.',
  },
  {
    id: 'coip-388-3',
    article: 'Art. 388',
    numeral: 'Num. 3',
    classLabel: 'Tercera Clase',
    title: 'Derramar sustancias deslizantes, inflamables o contaminantes',
    legalText:
      'La o el conductor que derrame en la vía pública sustancias o materiales deslizantes, inflamables o contaminantes, salvo caso fortuito o fuerza mayor debidamente comprobados, será sancionado con multa del cuarenta por ciento de un SBU y reducción de 7,5 puntos.',
    sbuPercentage: 40,
    pointsDeducted: 7.5,
    prisonDays: 0,
    vehicleRetention: false,
    keywords: ['derrame', 'aceite', 'combustible', 'contaminante', '388'],
    exampleScenario:
      'Tanquero presenta fuga activa de diésel en intersección urbana por válvula sin sello.',
  },
  {
    id: 'coip-388-7',
    article: 'Art. 388',
    numeral: 'Num. 7',
    classLabel: 'Tercera Clase',
    title: 'Conducir sin portar la licencia de conducir vigente',
    legalText:
      'La o el conductor que conduzca un vehículo a motor sin portar su licencia de conducir (teniendo licencia vigente emitida, pero no presentándola al agente), será sancionado con multa del cuarenta por ciento de un SBU y reducción de 7,5 puntos.',
    sbuPercentage: 40,
    pointsDeducted: 7.5,
    prisonDays: 0,
    vehicleRetention: false,
    keywords: ['no portar licencia', 'olvidó licencia', 'tercera clase', '388'],
    exampleScenario:
      'Conductor posee licencia tipo B vigente en el registro ANT, pero no la porta física ni digitalmente.',
  },

  // CUARTA CLASE (Art. 389)
  {
    id: 'coip-389-1',
    article: 'Art. 389',
    numeral: 'Num. 1',
    classLabel: 'Cuarta Clase',
    title: 'Desobedecer señales de tránsito, semáforo en rojo o al agente',
    legalText:
      'La o el conductor que desobedezca las órdenes de los agentes de tránsito, o que no respete las señales manuales de dichos agentes, en general toda señalización colocada en las vías públicas, tales como: semáforos, pare, ceda el paso, cruce o preferencia de vías.',
    sbuPercentage: 30,
    pointsDeducted: 6,
    prisonDays: 0,
    vehicleRetention: false,
    keywords: ['semáforo', 'luz roja', 'pare', 'ceda el paso', 'agente', 'señal', '389'],
    exampleScenario:
      'Vehículo cruza intersección con semáforo en fase roja poniendo en riesgo a peatones en paso cebra.',
  },
  {
    id: 'coip-389-2',
    article: 'Art. 389',
    numeral: 'Num. 2',
    classLabel: 'Cuarta Clase',
    title: 'Adelantar en curvas, puentes, túneles o lugares peligrosos',
    legalText:
      'La persona que adelante a otro vehículo en movimiento en zonas o sitios peligrosos, tales como: curvas, puentes, túneles, al coronar una cuesta o contraviniendo expresas normas reglamentarias o de señalización.',
    sbuPercentage: 30,
    pointsDeducted: 6,
    prisonDays: 0,
    vehicleRetention: false,
    keywords: ['adelantar', 'rebasar', 'doble línea', 'curva', 'túnel', '389'],
    exampleScenario:
      'Automóvil invade carril contrario cruzando doble línea continua amarilla en curva cerrada.',
  },
  {
    id: 'coip-389-6',
    article: 'Art. 389',
    numeral: 'Num. 6',
    classLabel: 'Cuarta Clase',
    title: 'Exceder límites de velocidad dentro del rango moderado',
    legalText:
      'La o el conductor que con un vehículo automotor exceda dentro de un rango moderado los límites de velocidad permitidos, de conformidad con los reglamentos de tránsito correspondientes.',
    sbuPercentage: 30,
    pointsDeducted: 6,
    prisonDays: 0,
    vehicleRetention: false,
    requiresSpeedInputs: true,
    keywords: ['velocidad', 'rango moderado', 'fotorradar', 'radar', '389'],
    exampleScenario:
      'Automóvil circula a 58 km/h en vía urbana cuyo límite es 50 km/h (rango moderado: >50 hasta 60 km/h).',
  },
  {
    id: 'coip-389-11',
    article: 'Art. 389',
    numeral: 'Num. 11',
    classLabel: 'Cuarta Clase',
    title: 'Conducir sin placas o con placas ocultas o alteradas',
    legalText:
      'La persona que conduzca un vehículo con placas de identificación vehicular alteradas, ocultas o sin las mismas, salvo que cuente con permiso provisional vigente.',
    sbuPercentage: 30,
    pointsDeducted: 6,
    prisonDays: 0,
    vehicleRetention: true,
    retentionNote: 'Aprehensión del vehículo si se presume adulteración o ausencia injustificada.',
    keywords: ['sin placas', 'placa oculta', 'alterada', 'identificación', '389'],
    exampleScenario:
      'Vehículo circula sin placa posterior y con placa delantera cubierta por marco plástico opaco.',
  },
  {
    id: 'coip-389-12',
    article: 'Art. 389',
    numeral: 'Num. 12',
    classLabel: 'Cuarta Clase',
    title: 'Conducir motocicleta sin casco de seguridad homologado',
    legalText:
      'La o el conductor de motocicletas, motonetas, bicimotos, tricar y cuadrones que no utilice adecuadamente el casco de seguridad homologado, o permita que su acompañante no lo utilice.',
    sbuPercentage: 30,
    pointsDeducted: 6,
    prisonDays: 0,
    vehicleRetention: false,
    keywords: ['moto', 'motocicleta', 'casco', 'homologado', '389'],
    exampleScenario:
      'Motociclista circula por avenida principal llevando el casco en el brazo y sin protección el pasajero.',
  },

  // QUINTA CLASE (Art. 390)
  {
    id: 'coip-390-3',
    article: 'Art. 390',
    numeral: 'Num. 3',
    classLabel: 'Quinta Clase',
    title: 'Conducir en sentido contrario al de la vía normal',
    legalText:
      'La o el conductor que conduzca un vehículo en sentido contrario al de la vía normal de circulación, siempre que la respectiva señalización esté clara y visible.',
    sbuPercentage: 15,
    pointsDeducted: 4.5,
    pointsAffectedByLottv2021: true,
    prisonDays: 0,
    vehicleRetention: false,
    keywords: ['contravía', 'sentido contrario', 'una vía', 'quinta clase', '390'],
    exampleScenario:
      'Vehículo ingresa en contravía media cuadra en calle unidireccional debidamente señalizada.',
  },
  {
    id: 'coip-390-10',
    article: 'Art. 390',
    numeral: 'Num. 10',
    classLabel: 'Quinta Clase',
    title: 'Estacionar en sitios prohibidos o espacios de discapacidad',
    legalText:
      'La persona que estacione un vehículo en los sitios prohibidos por la ley o los reglamentos de tránsito; o que, sin derecho, estacione su vehículo en los espacios destinados a un uso exclusivo de personas con discapacidad o mujeres embarazadas.',
    sbuPercentage: 15,
    pointsDeducted: 4.5,
    pointsAffectedByLottv2021: true,
    prisonDays: 0,
    vehicleRetention: false,
    keywords: ['estacionar', 'prohibido', 'discapacidad', 'rampa', 'parqueo', '390'],
    exampleScenario:
      'Automóvil particular sin credencial ni distintivo estacionado frente a rampa peatonal y señal de prohibido estacionar.',
  },
  {
    id: 'coip-390-19',
    article: 'Art. 390',
    numeral: 'Num. 19',
    classLabel: 'Quinta Clase',
    title: 'Uso indebido o reiterado de bocina en zonas urbanas',
    legalText:
      'La o el conductor que haga uso inadecuado y reiterado de la bocina u otros dispositivos sonoros contraviniendo las normas previstas en los reglamentos de tránsito y demás normas aplicables, referente a la emisión de ruidos.',
    sbuPercentage: 15,
    pointsDeducted: 4.5,
    pointsAffectedByLottv2021: true,
    prisonDays: 0,
    vehicleRetention: false,
    keywords: ['bocina', 'pito', 'ruido', 'hospital', 'escuela', '390'],
    exampleScenario:
      'Conductor acciona el claxon de manera prolongada frente a zona hospitalaria señalizada.',
  },

  // SEXTA CLASE (Art. 391)
  {
    id: 'coip-391-1',
    article: 'Art. 391',
    numeral: 'Num. 1',
    classLabel: 'Sexta Clase',
    title: 'Circular sin luces reglamentarias en horas de oscuridad',
    legalText:
      'La o el conductor que circule por las vías públicas sin luces en horas de oscuridad o en vías con escasa visibilidad.',
    sbuPercentage: 10,
    pointsDeducted: 3,
    pointsAffectedByLottv2021: true,
    prisonDays: 0,
    vehicleRetention: false,
    keywords: ['luces', 'faros', 'noche', 'oscuridad', 'sexta clase', '391'],
    exampleScenario:
      'Vehículo transita a las 20:15 por avenida principal con luces apagadas y sin neblineros.',
  },
  {
    id: 'coip-391-5',
    article: 'Art. 391',
    numeral: 'Num. 5',
    classLabel: 'Sexta Clase',
    title: 'No conservar distancia prudente de seguimiento',
    legalText:
      'La o el conductor que no conserve la distancia prudente de seguimiento respecto al vehículo que le precede, de conformidad con los reglamentos de tránsito.',
    sbuPercentage: 10,
    pointsDeducted: 3,
    pointsAffectedByLottv2021: true,
    prisonDays: 0,
    vehicleRetention: false,
    keywords: ['distancia', 'seguimiento', 'frenado', '391'],
    exampleScenario:
      'Conductor circula a menos de un metro del vehículo precedente en vía rápida.',
  },
  {
    id: 'coip-391-12',
    article: 'Art. 391',
    numeral: 'Num. 12',
    classLabel: 'Sexta Clase',
    title: 'Utilizar teléfono celular al conducir sin manos libres',
    legalText:
      'La o el conductor que utilice el teléfono celular mientras conduce y no haga uso del dispositivo homologado de manos libres.',
    sbuPercentage: 10,
    pointsDeducted: 3,
    pointsAffectedByLottv2021: true,
    prisonDays: 0,
    vehicleRetention: false,
    keywords: ['celular', 'teléfono', 'móvil', 'manos libres', 'distraído', '391'],
    exampleScenario:
      'Conductor manipula pantalla de teléfono celular con la mano derecha mientras avanza en tráfico urbano.',
  },
  {
    id: 'coip-391-15',
    article: 'Art. 391',
    numeral: 'Num. 15',
    classLabel: 'Sexta Clase',
    title: 'Conducir sin portar la matrícula vehicular vigente',
    legalText:
      'La o el conductor que circule sin portar la matrícula o documento habilitante del vehículo automotor.',
    sbuPercentage: 10,
    pointsDeducted: 3,
    pointsAffectedByLottv2021: true,
    prisonDays: 0,
    vehicleRetention: false,
    keywords: ['matrícula', 'documento', 'registro', '391'],
    exampleScenario:
      'Conductor no exhibe la matrícula física ni documento digital de matriculación anual vigente.',
  },

  // SÉPTIMA CLASE (Art. 392)
  {
    id: 'coip-392-2',
    article: 'Art. 392',
    numeral: 'Num. 2',
    classLabel: 'Séptima Clase',
    title: 'No utilizar cinturón de seguridad',
    legalText:
      'La o el conductor que no utilice el cinturón de seguridad o no exija su uso a los demás ocupantes del vehículo.',
    sbuPercentage: 5,
    pointsDeducted: 1.5,
    pointsAffectedByLottv2021: true,
    prisonDays: 0,
    vehicleRetention: false,
    keywords: ['cinturón', 'seguridad', 'séptima clase', '392'],
    exampleScenario:
      'Conductor y copiloto circulan sin abrocharse el cinturón de seguridad en vía urbana.',
  },
  {
    id: 'coip-392-6',
    article: 'Art. 392',
    numeral: 'Num. 6',
    classLabel: 'Séptima Clase',
    title: 'Arrojar desechos o basura desde el interior del vehículo',
    legalText:
      'La o el conductor o los pasajeros que arrojen desperdicios o basura hacia la vía pública desde el interior de un vehículo automotor.',
    sbuPercentage: 5,
    pointsDeducted: 1.5,
    pointsAffectedByLottv2021: true,
    prisonDays: 0,
    vehicleRetention: false,
    keywords: ['basura', 'desechos', 'arrojar', 'vía pública', '392'],
    exampleScenario:
      'Desde la ventana del vehículo detenido se arrojan envases plásticos hacia la calzada.',
  },
  {
    id: 'coip-392-9',
    article: 'Art. 392',
    numeral: 'Num. 9',
    classLabel: 'Séptima Clase',
    title: 'Instalar luces no reglamentarias o deslumbrantes',
    legalText:
      'La o el conductor que instale luces, faros o dispositivos luminosos no autorizados o deslumbrantes que afecten la visibilidad de otros usuarios.',
    sbuPercentage: 5,
    pointsDeducted: 1.5,
    pointsAffectedByLottv2021: true,
    prisonDays: 0,
    vehicleRetention: false,
    keywords: ['luces', 'led', 'barras', 'deslumbrante', '392'],
    exampleScenario:
      'Camioneta circula en zona urbana con barra LED auxiliar encendida encandilando al tránsito contrario.',
  },
];

export const SPEED_LIMIT_TABLE = [
  {
    vehicleType: 'Vehículos livianos, motocicletas y similares',
    urbanLimit: '50 km/h',
    urbanModerate: '> 50 a 60 km/h',
    perimeterLimit: '90 km/h',
    perimeterModerate: '> 90 a 120 km/h',
    highwayLimit: '100 km/h',
    highwayModerate: '> 100 a 135 km/h',
  },
  {
    vehicleType: 'Transporte público de pasajeros',
    urbanLimit: '40 km/h',
    urbanModerate: '> 40 a 50 km/h',
    perimeterLimit: '70 km/h',
    perimeterModerate: '> 70 a 100 km/h',
    highwayLimit: '90 km/h',
    highwayModerate: '> 90 a 115 km/h',
  },
  {
    vehicleType: 'Transporte de carga pesada',
    urbanLimit: '40 km/h',
    urbanModerate: '> 40 a 50 km/h',
    perimeterLimit: '70 km/h',
    perimeterModerate: '> 70 a 95 km/h',
    highwayLimit: '70 km/h',
    highwayModerate: '> 70 a 100 km/h',
  },
];

export const CASE_STUDY_PRESETS: CaseStudyPreset[] = [
  {
    id: 'caso-celular-uio',
    title: 'Caso 1: Uso de celular en avenida urbana',
    summary: 'Contravención de Sexta Clase (Art. 391 num. 12) en Quito sin manos libres.',
    difficulty: 'Básico',
    formData: {
      entityId: 'AMT_UIO',
      province: 'Pichincha',
      canton: 'Quito',
      location: 'Av. Amazonas y Av. Naciones Unidas, sentido norte-sur',
      driverId: '1724589138',
      driverName: 'Mateo Alejandro Cevallos Paredes',
      licenseType: 'B',
      currentPoints: 28,
      plate: 'PBA-4821',
      vehicleBrand: 'Kia',
      vehicleModel: 'Rio Sedan',
      vehicleYear: '2022',
      vehicleColor: 'Gris Plata',
      serviceType: 'Particular',
      infractionId: 'coip-391-12',
      observations:
        'Durante control preventivo en intersección semaforizada, se observa al conductor manipulando directamente un teléfono celular sin dispositivo manos libres mientras el vehículo se encontraba en marcha.',
    },
  },
  {
    id: 'caso-velocidad-moderada',
    title: 'Caso 2: Exceso de velocidad (rango moderado)',
    summary: 'Contravención de Cuarta Clase (Art. 389 num. 6) detectada en vía perimetral.',
    difficulty: 'Intermedio',
    formData: {
      entityId: 'ATM_GYE',
      province: 'Guayas',
      canton: 'Guayaquil',
      location: 'Vía Perimetral Km 14, sentido sur-norte',
      driverId: '0918472635',
      driverName: 'Valeria Fernanda Zambrano Mora',
      licenseType: 'B',
      currentPoints: 24,
      plate: 'GSA-7190',
      vehicleBrand: 'Chevrolet',
      vehicleModel: 'Onix Turbo',
      vehicleYear: '2023',
      vehicleColor: 'Blanco',
      serviceType: 'Particular',
      infractionId: 'coip-389-6',
      measuredSpeed: 108,
      speedLimit: 90,
      observations:
        'Cinamómetro debidamente calibrado registra circulación a 108 km/h en vía perimetral cuyo límite reglamentario para vehículos livianos es de 90 km/h (dentro del rango moderado hasta 120 km/h).',
    },
  },
  {
    id: 'caso-velocidad-grave',
    title: 'Caso 3: Velocidad fuera del rango moderado',
    summary: 'Contravención de Primera Clase (Art. 386 num. 3) con pena privativa de libertad.',
    difficulty: 'Avanzado',
    formData: {
      entityId: 'CTE',
      province: 'Manabí',
      canton: 'Portoviejo',
      location: 'Paso Lateral de Portoviejo, sector El Limón',
      driverId: '1309845124',
      driverName: 'Carlos Eduardo Mendoza Vélez',
      licenseType: 'C',
      currentPoints: 18,
      plate: 'MBA-3054',
      vehicleBrand: 'Toyota',
      vehicleModel: 'Hilux 4x4',
      vehicleYear: '2021',
      vehicleColor: 'Negro',
      serviceType: 'Particular',
      infractionId: 'coip-386-3',
      measuredSpeed: 142,
      speedLimit: 100,
      observations:
        'Vehículo liviano interceptado por unidad móvil registrando 142 km/h en carretera recta (límite máximo 100 km/h, rango moderado hasta 135 km/h). Procedimiento de aprehensión por contravención flagrante de primera clase.',
    },
  },
  {
    id: 'caso-licencia-caducada',
    title: 'Caso 4: Licencia de conducir caducada',
    summary: 'Contravención de Segunda Clase (Art. 387 num. 2) con retiro de documento.',
    difficulty: 'Intermedio',
    formData: {
      entityId: 'EMOV_CUE',
      province: 'Azuay',
      canton: 'Cuenca',
      location: 'Av. Ordóñez Lasso y Los Cedros',
      driverId: '0104928371',
      driverName: 'Lucía Beatriz Andrade Ordóñez',
      licenseType: 'B',
      currentPoints: 30,
      plate: 'ABA-9921',
      vehicleBrand: 'Hyundai',
      vehicleModel: 'Tucson',
      vehicleYear: '2020',
      vehicleColor: 'Azul Marino',
      serviceType: 'Particular',
      infractionId: 'coip-387-2',
      observations:
        'Al verificar documentos habilitantes en sistema informático de la ANT, se constata licencia de conducir tipo B caducada desde hace cinco meses. Se procede al retiro inmediato del documento conforme el Art. 387 numeral 2 del COIP.',
    },
  },
  {
    id: 'caso-llantas-bus',
    title: 'Caso 5: Llantas en mal estado en transporte',
    summary: 'Contravención Especial (Art. 383 COIP) con retención vehicular preventiva.',
    difficulty: 'Avanzado',
    formData: {
      entityId: 'ANT',
      province: 'Tungurahua',
      canton: 'Ambato',
      location: 'Panamericana Sur Km 6, Control Integrado Huachi',
      driverId: '1803459210',
      driverName: 'Jorge Luis Tipán Quispe',
      licenseType: 'D',
      currentPoints: 21,
      plate: 'TAA-0412',
      vehicleBrand: 'Hino',
      vehicleModel: 'AK Bus Interprovincial',
      vehicleYear: '2019',
      vehicleColor: 'Blanco / Franja Azul',
      serviceType: 'Transporte Público',
      infractionId: 'coip-383',
      observations:
        'Durante inspección técnica en terminal/control vial se verifica profundidad de labrado inferior a 1,6 mm en neumáticos posteriores derechos de unidad de transporte de pasajeros. Se dispone retención hasta sustitución de neumáticos.',
    },
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    category: 'Tipificación COIP',
    question:
      'Un conductor circula a 72 km/h en una avenida urbana de Quito cuyo límite máximo es 50 km/h (rango moderado hasta 60 km/h). ¿Qué clase de contravención comete?',
    options: [
      'Contravención de Primera Clase (Art. 386 num. 3)',
      'Contravención de Cuarta Clase (Art. 389 num. 6)',
      'Contravención de Segunda Clase (Art. 387)',
      'Contravención de Quinta Clase (Art. 390)',
    ],
    correctIndex: 0,
    legalReference: 'Art. 386 inc. 1 num. 3 COIP y Art. 191 Reglamento LOTTTSV',
    explanation:
      'Para vehículos livianos en zona urbana el límite es 50 km/h y el rango moderado llega hasta 60 km/h. Al circular a 72 km/h supera el rango moderado, configurándose contravención de Primera Clase: 3 días de privación de libertad, 1 SBU y -10 puntos.',
  },
  {
    id: 'q2',
    category: 'Procedimiento e Impugnación',
    question:
      '¿Cuál es el término legal que tiene un ciudadano para impugnar una boleta de citación de tránsito ante el juez competente desde su notificación?',
    options: [
      '3 días término (hábiles)',
      '5 días calendario',
      '10 días hábiles',
      '15 días desde el pago',
    ],
    correctIndex: 0,
    legalReference: 'Art. 644 del COIP',
    explanation:
      'El artículo 644 del COIP establece que la persona citada podrá impugnar la boleta de tránsito dentro del término de tres días contados a partir de la citación, presentando la copia de la boleta ante la o el juzgador de contravenciones de tránsito.',
  },
  {
    id: 'q3',
    category: 'Multas y Puntos',
    question:
      '¿Qué sanción corresponde por utilizar el teléfono celular mientras se conduce sin sistema de manos libres?',
    options: [
      'Sexta Clase: 10% de un SBU (Art. 391 num. 12)',
      'Cuarta Clase: 30% de un SBU (Art. 389)',
      'Séptima Clase: 5% de un SBU (Art. 392)',
      'Tercera Clase: 40% de un SBU (Art. 388)',
    ],
    correctIndex: 0,
    legalReference: 'Art. 391 numeral 12 del COIP',
    explanation:
      'El uso del teléfono celular sin dispositivo homologado de manos libres es una contravención de Sexta Clase sancionada con multa equivalente al 10% de un SBU.',
  },
  {
    id: 'q4',
    category: 'Tipificación COIP',
    question:
      'Si un conductor no porta su licencia física ni digital al ser detenido en un control, pero sí posee licencia vigente en el sistema ANT, ¿qué artículo aplica?',
    options: [
      'Art. 388 num. 7 (Tercera Clase: 40% SBU y -7,5 puntos)',
      'Art. 386 num. 1 (Primera Clase: 3 días PPL y 1 SBU)',
      'Art. 387 num. 2 (Segunda Clase: licencia caducada)',
      'Art. 392 (Séptima Clase: 5% SBU)',
    ],
    correctIndex: 0,
    legalReference: 'Art. 388 numeral 7 del COIP',
    explanation:
      'El COIP diferencia entre "conducir sin haber obtenido licencia" (Art. 386, Primera Clase con prisión) y "no portar la licencia" teniendo título vigente (Art. 388 num. 7, Tercera Clase: 40% SBU y -7,5 puntos).',
  },
  {
    id: 'q5',
    category: 'Casos Prácticos',
    question:
      'Un motociclista circula llevando a un acompañante que no usa casco de seguridad homologado. ¿Qué infracción se configura?',
    options: [
      'Cuarta Clase: 30% de un SBU y -6 puntos (Art. 389 num. 12)',
      'Séptima Clase: 5% de un SBU (Art. 392)',
      'Quinta Clase: 15% de un SBU (Art. 390)',
      'No hay sanción si solo el conductor lleva casco',
    ],
    correctIndex: 0,
    legalReference: 'Art. 389 numeral 12 del COIP',
    explanation:
      'El Art. 389 numeral 12 sanciona con el 30% de un SBU y reducción de 6 puntos al conductor de motocicleta que no utilice casco homologado o permita que su acompañante circule sin él.',
  },
  {
    id: 'q6',
    category: 'Multas y Puntos',
    question:
      '¿Con cuántos puntos iniciales se otorga la licencia de conducir en el Ecuador según la LOTTTSV?',
    options: ['30 puntos', '20 puntos', '15 puntos', '40 puntos'],
    correctIndex: 0,
    legalReference: 'Art. 97 de la LOTTTSV',
    explanation:
      'Toda licencia de conducir en Ecuador se emite con un máximo de treinta (30) puntos de crédito, que se reducen conforme se cometen infracciones sancionadas con pérdida de puntos.',
  },
  {
    id: 'q7',
    category: 'Tipificación COIP',
    question:
      '¿Cuál es la sanción para quien conduzca un vehículo con las llantas lisas o en mal estado (Art. 383 COIP)?',
    options: [
      '5 a 15 días de privación de libertad, -5 puntos y retención del vehículo',
      'Solo multa del 15% de un SBU sin retención',
      '30 días de prisión y suspensión definitiva de licencia',
      'Multa del 5% de un SBU',
    ],
    correctIndex: 0,
    legalReference: 'Art. 383 del COIP',
    explanation:
      'El Art. 383 COIP establece pena privativa de libertad de 5 a 15 días, disminución de 5 puntos en la licencia y retención del vehículo hasta superar la causa; en transporte público la pena se duplica.',
  },
  {
    id: 'q8',
    category: 'Casos Prácticos',
    question:
      'En una prueba de alcoholemia, un conductor particular registra 0,95 gramos de alcohol por litro de sangre. ¿Qué sanción del Art. 385 COIP le corresponde?',
    options: [
      '2 SBU de multa, -10 puntos, 15 días de PPL y aprehensión 24h',
      '1 SBU de multa, -5 puntos y 5 días de PPL',
      '3 SBU de multa, 60 días de suspensión y 30 días de PPL',
      'Solo retención del vehículo sin multa económica',
    ],
    correctIndex: 0,
    legalReference: 'Art. 385 numeral 2 del COIP',
    explanation:
      'El rango mayor a 0,8 hasta 1,2 g/l de alcohol en sangre corresponde al Art. 385 numeral 2: multa de 2 SBU, pérdida de 10 puntos, 15 días de privación de libertad y aprehensión del vehículo por 24 horas.',
  },
  {
    id: 'q9',
    category: 'Procedimiento e Impugnación',
    question:
      'Si una boleta de citación es impugnada dentro del término legal y el juez confirma la culpabilidad, ¿qué sucede con el proceso?',
    options: [
      'La sentencia de contravención de tránsito que impone solo multa no es susceptible de apelación',
      'Se anula automáticamente si el agente no asiste aunque haya video',
      'Siempre se duplica la multa económica por impugnar',
      'Se traslada a la Corte Constitucional',
    ],
    correctIndex: 0,
    legalReference: 'Art. 644 inciso 4 del COIP',
    explanation:
      'Según el Art. 644 del COIP, la sentencia dictada en audiencia de impugnación que imponga únicamente pena pecuniaria (multa) causará ejecutoria y no será susceptible de recurso de apelación.',
  },
  {
    id: 'q10',
    category: 'Multas y Puntos',
    question:
      '¿Qué porcentaje del Salario Básico Unificado (SBU) corresponde a una contravención de Segunda Clase (Art. 387)?',
    options: ['50% de un SBU y -9 puntos', '40% de un SBU y -7,5 puntos', '30% de un SBU y -6 puntos', '100% de un SBU y -10 puntos'],
    correctIndex: 0,
    legalReference: 'Art. 387 del COIP',
    explanation:
      'Las contravenciones de Segunda Clase (Art. 387) se sancionan con multa del 50% de un SBU y reducción de 9 puntos en la licencia de conducir.',
  },
  {
    id: 'q11',
    category: 'Casos Prácticos',
    question:
      'Un vehículo particular estaciona sobre una rampa destinada exclusivamente para personas con discapacidad. ¿Qué artículo aplica?',
    options: [
      'Art. 390 num. 10 (Quinta Clase: 15% SBU)',
      'Art. 392 num. 2 (Séptima Clase: 5% SBU)',
      'Art. 386 num. 2 (Primera Clase: 1 SBU)',
      'Art. 388 num. 1 (Tercera Clase: 40% SBU)',
    ],
    correctIndex: 0,
    legalReference: 'Art. 390 numeral 10 del COIP',
    explanation:
      'Estacionar en sitios prohibidos o espacios exclusivos para personas con discapacidad o mujeres embarazadas es una contravención de Quinta Clase sancionada con el 15% de un SBU.',
  },
  {
    id: 'q12',
    category: 'Tipificación COIP',
    question:
      '¿Qué ocurre cuando un conductor ocasiona un accidente de tránsito que produce únicamente daños materiales inferiores a 2 SBU?',
    options: [
      'Contravención de Segunda Clase (Art. 387 num. 1): 50% SBU y -9 puntos',
      'Delito culposo de tránsito (Art. 380): 2 SBU y -6 puntos',
      'Contravención de Séptima Clase: 5% SBU',
      'Prisión de 1 a 3 años',
    ],
    correctIndex: 0,
    legalReference: 'Art. 387 numeral 1 vs. Art. 380 del COIP',
    explanation:
      'Cuando los daños materiales son inferiores a 2 SBU se trata de una contravención de Segunda Clase (Art. 387 num. 1). Si superan los 2 SBU pasa a ser delito de daños materiales (Art. 380).',
  },
  {
    id: 'q13',
    category: 'Procedimiento e Impugnación',
    question:
      'Si un conductor se niega a firmar la boleta de citación física entregada por el agente de tránsito, ¿qué validez tiene la citación?',
    options: [
      'Es válida siempre que el agente deje constancia de la negativa en la boleta',
      'Queda anulada automáticamente en el sitio',
      'Requiere obligatoriamente dos testigos notariales',
      'Se convierte en delito penal de desacato',
    ],
    correctIndex: 0,
    legalReference: 'Art. 644 COIP y Reglamento de Aplicación LOTTTSV',
    explanation:
      'La firma del presunto contraventor acredita la notificación, pero su negativa no invalida la citación si el agente deja constancia expresa de tal hecho en el documento.',
  },
  {
    id: 'q14',
    category: 'Casos Prácticos',
    question:
      'Un vehículo circula sin usar cinturón de seguridad y además arroja basura a la calzada. ¿Cómo se describen estas faltas en el COIP?',
    options: [
      'Ambas son contravenciones de Séptima Clase (Art. 392 nums. 2 y 6: 5% SBU c/u)',
      'Son contravenciones de Cuarta Clase (30% SBU)',
      'No usar cinturón es Primera Clase y arrojar basura es Sexta Clase',
      'Son faltas administrativas sin multa económica',
    ],
    correctIndex: 0,
    legalReference: 'Art. 392 numerales 2 y 6 del COIP',
    explanation:
      'Tanto no utilizar el cinturón de seguridad (num. 2) como arrojar desechos desde el vehículo (num. 6) constan en el Art. 392 como contravenciones de Séptima Clase (5% SBU).',
  },
  {
    id: 'q15',
    category: 'Multas y Puntos',
    question:
      'Para un vehículo liviano en carreteras del Ecuador, ¿cuál es el límite máximo reglamentario y hasta qué velocidad llega su rango moderado?',
    options: [
      'Límite 100 km/h; rango moderado hasta 135 km/h',
      'Límite 90 km/h; rango moderado hasta 110 km/h',
      'Límite 110 km/h; rango moderado hasta 140 km/h',
      'Límite 80 km/h; rango moderado hasta 100 km/h',
    ],
    correctIndex: 0,
    legalReference: 'Art. 191 del Reglamento General a la LOTTTSV',
    explanation:
      'En carreteras, el límite para livianos es 100 km/h con rango moderado de >100 a 135 km/h (Cuarta Clase). Superar los 135 km/h constituye contravención de Primera Clase (Art. 386).',
  },
];
