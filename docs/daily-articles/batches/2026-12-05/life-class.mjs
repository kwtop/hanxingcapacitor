const text = (en, es) => ({ en, es });

export default {
  sourceId: '22/正文-02-持续运行寿命等级与保修条件.md',
  keywords: ['motor capacitor life class selection', 'motor capacitor life at rated voltage', 'motor capacitor endurance test documentation', 'motor capacitor climatic category 40/85/21', 'motor capacitor design life vs warranty'],
  guide: {
    slug: 'motor-capacitor-life-class-and-reliability-specification', defaultSeries: 'CBB65', category: 'Prepare your RFQ',
    title: text('Motor capacitor life class selection for continuous operation', 'Selección de la clase de vida de condensadores para servicio continuo'),
    seoTitle: text('Motor Capacitor Life Class Selection and Reliability', 'Clase de vida y fiabilidad de condensadores de motor'),
    summary: text('Choose a motor capacitor life class from operating hours, rated voltage and installed temperature. Read endurance reports and distinguish design life from warranty.', 'Elija la clase de vida según las horas, la tensión nominal y la temperatura de montaje. Interprete los ensayos de duración y diferencie vida de diseño y garantía.'),
    answer: text('Choose the life class from the hours the capacitor remains energized and the rating that applies at its actual operating conditions. IEC 60252-1 operation classes A, B, C and D correspond to probable lives of 30,000, 10,000, 3,000 and 1,000 hours at the stated rated conditions. A class applies with its voltage, temperature, frequency and duty. The endurance report supports that technical rating, while the written order terms define the warranty.', 'Elija la clase de vida según las horas durante las que el condensador permanece energizado y el valor aplicable a sus condiciones de funcionamiento. Las clases de servicio A, B, C y D de IEC 60252-1 corresponden a vidas probables de 30,000, 10,000, 3,000 y 1,000 horas bajo las condiciones nominales indicadas. Cada clase está asociada a tensión, temperatura, frecuencia y servicio. El ensayo de duración respalda ese valor técnico y las condiciones escritas del pedido definen la garantía.'),
    sources: [
      { label: text('IEC 60252-1:2010+A1:2013 consolidated standard excerpt', 'Extracto consolidado de IEC 60252-1:2010+A1:2013'), href: 'https://www.normsplash.com/Samples/IEC/137918879/IEC-60252-1-2010-AMD1-2013-CSV-en-fr-2.pdf' },
      { label: text('TDK B32350/B32352 motor-run capacitor data sheet', 'Ficha TDK B32350/B32352 para condensadores de marcha'), href: 'https://product.tdk.com/system/files/dam/doc/product/capacitor/film/ac-motor/data_sheet/20/25/ds/b32350_b32352.pdf' },
      { label: text('HAN XING capacitor inspection records', 'Registros de inspección de condensadores HAN XING'), href: '/resources/motor-capacitor-inspection-report-checklist/' },
      { label: text('HAN XING quotation and order terms', 'Condiciones de presupuesto y pedido de HAN XING'), href: '/terms/' },
    ],
    inquiry: {
      heading: text('Specify operating life for your capacitor order', 'Especifique la vida de funcionamiento de su pedido'),
      note: text('Send the duty profile, expected energized hours, capacitor terminal voltage, installed temperature and required model documents.', 'Envíenos el perfil de servicio, las horas previstas de conexión, la tensión entre terminales, la temperatura de montaje y los documentos requeridos.'),
      label: text('Request model documents and a quote', 'Solicitar documentación del modelo y presupuesto'), request: 'documents',
    },
    related: [
      { label: text('CBB65 temperature ratings', 'Temperaturas nominales de CBB65'), href: '/resources/cbb65-capacitor-temperature-ratings/' },
      { label: text('Safety classes and certification coverage', 'Clases de seguridad y alcance de certificaciones'), href: '/resources/iec-60252-1-capacitor-safety-classes/' },
    ],
    buyerGuideOrder: 14, buyerGuideOnly: true,
    buyerCardTitle: text('Life class, endurance and warranty', 'Clase de vida, duración y garantía'), publishedAt: '2026-12-05',
  },
  layout: {
    sections: [
      {
        id: 'calculate-energized-hours',
        heading: text('Calculate the hours the capacitor stays energized', 'Calcule las horas durante las que el condensador permanece energizado'),
        paragraphs: [
          text('Use the operating schedule of the capacitor circuit. Cabinet power-on hours can include periods when a controller or protective device has stopped the motor. If production has different seasonal or shift patterns, calculate those periods separately. Keep the schedule with the hour target so it can be revised when the equipment duty changes.', 'Utilice el horario de funcionamiento del circuito del condensador. Las horas con el armario alimentado pueden incluir periodos en los que un controlador o una protección ha detenido el motor. Si hay distintos turnos o temporadas, calcule cada periodo por separado. Guarde el horario con el objetivo de horas para revisarlo cuando cambie el servicio del equipo.'),
          text('Consider a fan capacitor energized for 12 hours a day on 200 days each season. It accumulates 2,400 hours per season and 12,000 hours over five seasons. The 10,000-hour Class B rating is 2,000 hours below that target. A documented Class A rating covers the hour requirement when its rated electrical and temperature conditions cover the application.', 'Considere un condensador de ventilador conectado 12 horas al día durante 200 días por temporada. Acumula 2,400 horas por temporada y 12,000 horas en cinco temporadas. La clase B de 10,000 horas queda 2,000 horas por debajo del objetivo. Una clase A documentada cubre el requisito de horas cuando sus condiciones eléctricas y térmicas nominales abarcan la aplicación.'),
          text('A continuously energized capacitor reaches 8,760 hours in a non-leap year. A seasonal machine can take much longer in calendar time to accumulate the same hours. Operation class describes probable life under rated conditions. An individual capacitor’s replacement interval still belongs in the equipment’s maintenance plan.', 'Un condensador conectado continuamente acumula 8,760 horas en un año no bisiesto. Una máquina estacional puede necesitar mucho más tiempo de calendario para alcanzar las mismas horas. La clase de servicio describe una vida probable bajo condiciones nominales. El intervalo de sustitución de una pieza individual debe establecerse en el plan de mantenimiento del equipo.'),
        ],
        tables: [{
          caption: text('IEC 60252-1 operation-class hours at rated conditions', 'Horas de las clases de servicio IEC 60252-1 bajo condiciones nominales'),
          headers: [text('Operation class', 'Clase de servicio'), text('Probable operating life', 'Vida probable de funcionamiento')],
          rows: [['A', '30,000 h'], ['B', '10,000 h'], ['C', '3,000 h'], ['D', '1,000 h']],
        }],
      },
      {
        id: 'read-the-life-rating-at-voltage',
        heading: text('Read life at the voltage row you will use', 'Lea la vida en la fila de tensión que vaya a utilizar'),
        paragraphs: [
          text('A capacitor can have different life ratings at different voltages. TDK’s B32350/B32352 data sheet, for example, states 30,000 hours at 400 VAC and 10,000 hours at 450 VAC for the listed series conditions. This illustrates why a family’s highest voltage and longest advertised life must be read with their corresponding rows. Those TDK ratings do not establish a rating for a HAN XING part.', 'Un condensador puede tener distintas vidas nominales a diferentes tensiones. Por ejemplo, la ficha TDK B32350/B32352 indica 30,000 horas a 400 VAC y 10,000 horas a 450 VAC bajo las condiciones declaradas para esa serie. Esto explica por qué la tensión máxima y la mayor vida anunciada deben leerse en sus respectivas filas. Esos valores de TDK no establecen una clasificación para una pieza HAN XING.'),
          text('For the exact orderable model, retain the life class together with capacitor terminal voltage, temperature basis, frequency and continuous or intermittent duty. A lower-voltage Class A entry cannot support a purchase requiring a different voltage row. Where service falls between published entries, obtain the manufacturer’s applicable rating instead of interpolating a longer life.', 'Para el modelo exacto, registre la clase junto con la tensión entre terminales, el criterio de temperatura, la frecuencia y el servicio continuo o intermitente. Una clase A a menor tensión no respalda un pedido que necesita otra fila. Si el servicio queda entre valores publicados, solicite al fabricante el valor aplicable en lugar de interpolar una vida superior.'),
          text('The motor supply is another separate field. The auxiliary-winding circuit determines the stress across the capacitor. Use the motor or equipment specification for the required capacitor rating and give the supplier the intended operating profile, including hot periods and relevant load states.', 'La alimentación del motor es otro dato distinto. El circuito del devanado auxiliar determina el esfuerzo sobre el condensador. Utilice la especificación del motor o equipo para establecer el valor requerido y comunique el perfil de funcionamiento previsto, incluidos los periodos de calor y los estados de carga relevantes.'),
        ],
        citations: [{ paragraph: 0, label: text('TDK voltage and life entries, page 3', 'TDK: valores de tensión y vida, página 3'), href: 'https://product.tdk.com/system/files/dam/doc/product/capacitor/film/ac-motor/data_sheet/20/25/ds/b32350_b32352.pdf#page=3' }],
      },
      {
        id: 'read-the-endurance-evidence',
        heading: text('Read what the endurance test actually covered', 'Lea el alcance real del ensayo de duración'),
        paragraphs: [
          text('The operation-class hours and the endurance-test duration describe different quantities. The test report needs the standard and edition, applied voltage, temperature, frequency, duty and completed duration. It also needs the tested model or a documented construction group that includes the proposed part. A report for another capacitance or case requires a stated basis for its coverage.', 'Las horas de la clase de servicio y la duración del ensayo son magnitudes distintas. El informe debe identificar la norma y edición, tensión aplicada, temperatura, frecuencia, servicio y tiempo completado. También debe identificar el modelo ensayado o un grupo constructivo documentado que incluya la pieza propuesta. Si corresponde a otra capacidad o carcasa, debe explicarse el fundamento de su cobertura.'),
          text('Read the initial and final capacitance values alongside the permitted drift and the other required results. A percentage change from each specimen’s initial reading differs from deviation against nominal capacitance. Recording the baseline avoids comparing a drift criterion with a delivery-tolerance limit. Include failed or interrupted specimens in the record used to judge the test.', 'Lea las capacidades iniciales y finales junto con la variación permitida y los demás resultados exigidos. El cambio porcentual respecto a la lectura inicial de cada muestra difiere de la desviación respecto a la capacidad nominal. Registrar la referencia evita comparar un criterio de variación con una tolerancia de entrega. El registro utilizado para evaluar el ensayo debe incluir las muestras fallidas o interrumpidas.'),
          text('An incoming capacitance test can identify a wrong part or establish a baseline for the shipment. Qualification of a changed dielectric, electrode pattern, winding, fill or case needs the appropriate technical evidence. Link the accepted report and construction revision to the model and lot on the purchase order.', 'La medida de capacidad en recepción permite detectar una pieza incorrecta o establecer la referencia del envío. La cualificación de un cambio de dieléctrico, metalización, bobinado, relleno o carcasa requiere la evidencia técnica correspondiente. Relacione el informe aceptado y la revisión constructiva con el modelo y lote del pedido.'),
        ],
      },
      {
        id: 'climatic-category-and-installation',
        heading: text('Relate 40/85/21 to the installed conditions', 'Relacione 40/85/21 con las condiciones de montaje'),
        paragraphs: [
          text('The 40/85/21 marking on our photographed CBB65 sample gives a −40 °C lower category temperature, a +85 °C upper category temperature and a 21-day damp-heat test category. A 40/70/21 marking has a different upper category temperature. Use The ordered model’s documented category and temperature measurement basis. Another sample photograph cannot fill a missing rating.', 'La indicación 40/85/21 de nuestra muestra fotografiada CBB65 corresponde a −40 °C de temperatura inferior de categoría, +85 °C de temperatura superior y una categoría de ensayo de calor húmedo de 21 días. La marca 40/70/21 tiene otra temperatura superior. Utilice la categoría documentada y el punto de medida del modelo solicitado. La fotografía de otra muestra no permite completar un valor que falta.'),
          text('The damp-heat duration describes a test category under defined conditions. Describe the operating humidity and any condensation expected in the actual enclosure. A cold component moved into warm humid air can collect condensation before it reaches ambient temperature. Storage and transport conditions belong on the order separately from operating limits.', 'La duración de calor húmedo describe una categoría de ensayo bajo condiciones definidas. Especifique la humedad y la condensación previstas dentro del cerramiento. Una pieza fría trasladada a aire cálido y húmedo puede acumular condensación antes de alcanzar la temperatura ambiente. Las condiciones de almacenamiento y transporte deben figurar por separado de los límites de funcionamiento.'),
          text('Measure temperature at the point named by the capacitor specification with the actual bracket, enclosure and airflow under the equipment’s permitted test conditions. Record the load and sensor location. A later move next to a motor or hot discharge stream can invalidate the earlier thermal assessment even when the capacitor model stays the same.', 'Mida la temperatura en el punto indicado por la especificación, con el soporte, cerramiento y ventilación reales y en las condiciones de ensayo permitidas para el equipo. Registre la carga y la posición del sensor. Un traslado posterior junto a un motor o una corriente de descarga caliente puede invalidar la evaluación térmica aunque se mantenga el mismo modelo de condensador.'),
        ],
      },
      {
        id: 'life-class-and-warranty',
        heading: text('Put the life rating and warranty on separate order lines', 'Documente por separado la vida nominal y la garantía'),
        paragraphs: [
          text('The life-class specification establishes the technical operating requirement. The quotation or contract establishes the warranty period, start event, coverage, exclusions and claim procedure. A longer probable operating life does not automatically extend those commercial terms. Stock held between shipment and installation can also affect the usable warranty period when coverage starts at shipment.', 'La especificación de clase de vida establece el requisito técnico de funcionamiento. El presupuesto o contrato establece el plazo de garantía, su inicio, la cobertura, las exclusiones y el procedimiento de reclamación. Una vida probable mayor no amplía automáticamente esas condiciones comerciales. El tiempo de stock entre expedición e instalación también puede reducir la cobertura disponible si la garantía empieza al expedir.'),
          text('Before releasing an order, keep the exact model and revision, selected life row, endurance-report reference and warranty terms in the same file. A later claim can then be matched to the order, batch and agreed service conditions. Send HAN XING the duty profile, required hours, capacitor voltage and installed temperature to identify the model documentation to review.', 'Antes de autorizar el pedido, reúna el modelo y revisión exactos, la fila de vida seleccionada, la referencia del ensayo y la garantía en el mismo expediente. Así podrá relacionar una reclamación posterior con el pedido, el lote y las condiciones acordadas. Envíe a HAN XING el perfil de servicio, las horas requeridas, la tensión del condensador y la temperatura de montaje para identificar la documentación que debe estudiarse.'),
        ],
      },
    ], details: [],
  },
};
