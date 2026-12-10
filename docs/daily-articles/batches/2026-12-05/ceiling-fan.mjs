const text = (en, es) => ({ en, es });

export default {
  sourceId: '14/正文-01-吊扇的电容分段和电机类型.md',
  keywords: ['ceiling fan capacitors', 'ceiling fan capacitor replacement', 'ceiling fan capacitor multiple sections', 'ceiling fan capacitor 250V vs 450V', 'ceiling fan capacitor AC vs DC motor'],
  guide: {
    slug: 'ceiling-fan-capacitor-sections-and-harnesses',
    defaultSeries: 'CBB61',
    category: 'Compare & select',
    title: text('How to match ceiling fan capacitors, harnesses and controls', 'Cómo elegir condensadores, mazos de cables y controles para ventiladores de techo'),
    seoTitle: text('Ceiling Fan Capacitors and Replacement Controls by Model', 'Condensadores de ventilador de techo por modelo y circuito'),
    summary: text('Find the correct ceiling fan capacitor or harness by model. Match each speed-control section, wire function, µF, VAC, frequency and installed temperature.', 'Identifique el condensador o mazo correcto por el modelo del ventilador. Compare cada sección, la función de los cables, µF, VAC, frecuencia y temperatura de montaje.'),
    answer: text('Choose a ceiling fan capacitor from the fan’s complete model and wiring diagram. A capacitor-run AC motor needs the specified capacitance and tolerance at the correct circuit position. Multi-section speed controls need every section mapped to its switch contacts. Where the manufacturer supplies a complete harness or receiver, use the listed assembly. An AC supply at the ceiling also powers some DC-motor fans, so establish the motor type before ordering a run capacitor.', 'Elija el condensador a partir del modelo completo y del esquema del ventilador. Un motor de CA con condensador permanente necesita la capacidad y tolerancia especificadas en la posición correcta del circuito. En un control de velocidad con varias secciones, cada sección debe corresponder a los contactos del interruptor. Si el fabricante suministra un mazo completo o un receptor, utilice el conjunto indicado. Algunos ventiladores con motor de CC también reciben CA en el techo, por lo que debe identificar el tipo de motor antes de pedir un condensador de marcha.'),
    sources: [
      { label: text('Hunter Fan electrical-component service guidance', 'Hunter Fan: servicio de componentes eléctricos'), href: 'https://support.hunterfan.com/hc/en-us/articles/115001407634-Can-I-purchase-electrical-components-for-my-fan' },
      { label: text('Hunter Pacific Concept AC parts and controls', 'Hunter Pacific Concept AC: piezas y controles'), href: 'https://hunterpacificinternational.com.au/product/concept-ac/' },
      { label: text('Oriental Motor capacitor replacement guidance', 'Oriental Motor: sustitución de condensadores'), href: 'https://faq.orientalmotor.com/can-i-use-capacitors-other-than-the-one-that-comes-with-the-ac-motor' },
      { label: text('HAN XING CBB61 fan capacitors', 'Condensadores CBB61 para ventiladores HAN XING'), href: '/products/cbb61-fan-capacitor/' },
    ],
    inquiry: {
      heading: text('Specify a ceiling fan capacitor', 'Especifique un condensador para ventilador de techo'),
      note: text('Send the fan model, required section values, wiring diagram and quantity. Include the connector view and installed dimensions for a harness-mounted part.', 'Envíenos el modelo del ventilador, los valores de cada sección, el esquema y la cantidad. Incluya una vista del conector y las dimensiones de montaje si la pieza forma parte de un mazo.'),
      label: text('Request a fan capacitor quote', 'Solicitar presupuesto de condensadores para ventiladores'), request: 'quote',
    },
    related: [
      { label: text('CBB61 leads and blade terminals', 'Cables y terminales de pala CBB61'), href: '/resources/cbb61-wire-leads-blade-terminals/' },
      { label: text('CBB61 ratings and replacement', 'Valores nominales y sustitución de CBB61'), href: '/resources/cbb61-capacitor-ratings-replacement/' },
    ],
    buyerGuideOrder: 11,
    buyerCardTitle: text('Ceiling fan capacitors and controls', 'Condensadores y controles de ventiladores de techo'),
    buyerGuideOnly: true,
    publishedAt: '2026-12-05',
  },
  layout: {
    sections: [
      {
        id: 'identify-the-service-assembly',
        heading: text('Find the service assembly for the fan', 'Identifique el conjunto de recambio del ventilador'),
        paragraphs: [
          text('A fan’s name and blade span rarely identify its electrical parts. The full model, revision and installed control determine the relevant parts list. A pull-chain fan, a wall-controlled fan and a remote-controlled version can share a housing while using different switches or electrical assemblies. Include the light-kit option when it appears in the model reference.', 'El nombre comercial y el diámetro de las aspas rara vez identifican las piezas eléctricas. El modelo completo, la revisión y el control instalado determinan qué despiece corresponde. Un ventilador de cadena, uno con control de pared y una versión con mando pueden compartir carcasa y utilizar distintos interruptores o conjuntos eléctricos. Incluya la opción de iluminación cuando forme parte de la referencia.'),
          text('Hunter Fan’s service guidance describes a plug-connected electrical kit for covered pull-chain models. The kit includes the capacitor and switches. If the service list specifies that harness, its approved fan-model coverage determines the order. Replacing an individual component inside the kit requires the equipment maker’s permission and component specification.', 'La guía de servicio de Hunter Fan describe un kit eléctrico enchufable para los modelos de cadena que cubre. El kit incluye el condensador y los interruptores. Si el despiece especifica ese mazo, el pedido debe respetar los modelos de ventilador para los que está aprobado. Sustituir un componente individual del kit requiere la autorización y especificación del fabricante del equipo.'),
          text('On some AC fans, the motor capacitor and the wall-control capacitor are separate service items. Hunter Pacific’s Concept AC information distinguishes these positions. A slow motor and a missing speed therefore lead to different circuit checks. Record the affected position on the fan diagram before matching a replacement.', 'En algunos ventiladores de CA, el condensador del motor y el del control de pared son recambios distintos. La información de Concept AC de Hunter Pacific diferencia estas posiciones. Por ello, un motor lento y la pérdida de una velocidad requieren revisar partes distintas del circuito. Marque la posición afectada en el esquema antes de elegir el recambio.'),
        ],
        citations: [{ paragraph: 1, label: text('Hunter Fan service guidance', 'Guía de servicio de Hunter Fan'), href: 'https://support.hunterfan.com/hc/en-us/articles/115001407634-Can-I-purchase-electrical-components-for-my-fan' }],
      },
      {
        id: 'ac-supply-and-motor-type',
        heading: text('AC supply and motor type are separate specifications', 'La alimentación de CA y el tipo de motor son especificaciones distintas'),
        paragraphs: [
          text('A permanent split capacitor motor keeps its run capacitor in the auxiliary-winding circuit during operation. A speed switch or wall control can select additional capacitor sections. The motor diagram identifies the run position and the switching arrangement for that fan.', 'Un motor con condensador permanente mantiene el condensador de marcha en el circuito del devanado auxiliar durante el funcionamiento. El interruptor de velocidad o el control de pared puede seleccionar secciones adicionales. El esquema del motor identifica la posición de marcha y la disposición de conmutación de ese ventilador.'),
          text('A DC ceiling fan receives power through an electronic drive or receiver. Its input can still be AC. The equipment diagram determines whether a fault calls for a receiver, motor or another listed assembly. A capacitor on a power board has its own circuit specification, so a CBB61 motor run capacitor should only be quoted for a position that actually specifies an AC film run component.', 'Un ventilador de techo con motor de CC recibe energía mediante un accionamiento electrónico o receptor. Su entrada puede seguir siendo de CA. El esquema determina si una avería requiere un receptor, un motor u otro conjunto del despiece. Un condensador de la placa de alimentación tiene su propia especificación, por lo que solo procede cotizar un CBB61 cuando esa posición requiere realmente un condensador permanente de película para CA.'),
          text('A remote control alone does not identify the motor technology. AC fans can also have receivers. Keep the receiver or wall-control reference alongside the motor reference, especially when the control has been changed during an earlier repair.', 'La presencia de un mando a distancia no identifica por sí sola la tecnología del motor. Los ventiladores de CA también pueden tener receptores. Conserve la referencia del receptor o control de pared junto a la del motor, especialmente si el control se cambió en una reparación anterior.'),
        ],
      },
      {
        id: 'map-each-capacitor-section',
        heading: text('Map each section to the speed switch', 'Asocie cada sección con el interruptor de velocidad'),
        paragraphs: [
          text('A multi-section ceiling fan capacitor is defined by the value and two endpoints of each section. Several sections can share a common node. Other constructions bring out separate connections. Wire count and insulation colour cannot establish that arrangement. A replacement drawing needs the same electrical functions even when its wire colours differ.', 'Un condensador de ventilador con varias secciones se define por el valor y los dos extremos de cada sección. Varias secciones pueden compartir un nodo común. Otras construcciones disponen de conexiones independientes. Ni el número de cables ni su color permiten determinar esa disposición. El plano del recambio debe reproducir las funciones eléctricas, aunque los colores sean distintos.'),
          text('For a hypothetical control containing 2 µF and 3.5 µF sections, the total becomes 5.5 µF only when both are connected in parallel across the same two nodes. A switch that selects one section at a time uses the separate values. The sum on a purchasing spreadsheet cannot replace the fan’s actual switching diagram.', 'En un control hipotético con secciones de 2 µF y 3.5 µF, el total es 5.5 µF únicamente cuando ambas están en paralelo entre los mismos dos nodos. Un interruptor que selecciona una sección cada vez utiliza los valores por separado. La suma en una hoja de compras no sustituye al esquema real de conmutación del ventilador.'),
          text('Draw a multi-pin connector from its mating face and identify the cavity numbers. The rear view reverses the apparent left-to-right order. Fan harnesses also carry lighting and other circuits, so identify the capacitor endpoints within the complete plug. A shared capacitor node takes its connection from the fan diagram.', 'Represente el conector multipolar desde la cara de acoplamiento e identifique las cavidades. La vista posterior invierte el orden aparente de izquierda a derecha. Los mazos también transportan circuitos de iluminación y otras funciones, por lo que hay que identificar los extremos del condensador dentro del conector completo. La conexión de un nodo común depende del esquema del ventilador.'),
        ],
      },
      {
        id: 'retain-the-specified-capacitance',
        heading: text('Retain the specified µF at every speed', 'Mantenga los µF especificados en cada velocidad'),
        paragraphs: [
          text('A larger capacitor changes the electrical conditions in the motor or speed-control circuit. Retain the fan maker’s nominal values and tolerances to restore the designed speeds. Oriental Motor identifies loss of torque, vibration and overheating among the possible effects of mismatched capacitance in its AC motors.', 'Aumentar la capacidad modifica las condiciones eléctricas del motor o del control de velocidad. Para recuperar las velocidades previstas, mantenga los valores nominales y las tolerancias del fabricante. Oriental Motor identifica la pérdida de par, las vibraciones y el sobrecalentamiento entre los posibles efectos de una capacidad inadecuada en sus motores de CA.'),
          text('If one speed is missing, a qualified technician traces that switch position and its capacitor section. If every speed is slow, the diagnosis also covers the supply and motor circuit. Before opening the housing, isolate the supply at the breaker and follow the maker’s discharge and absence-of-voltage procedure. A remote or pull chain does not provide electrical isolation.', 'Si falta una velocidad, un técnico cualificado debe seguir esa posición del interruptor y su sección del condensador. Si todas las velocidades son lentas, el diagnóstico también abarca la alimentación y el motor. Antes de abrir la carcasa, aísle la alimentación mediante el interruptor automático y siga el procedimiento del fabricante para descargar el condensador y verificar la ausencia de tensión. El mando o la cadena no proporcionan aislamiento eléctrico.'),
        ],
        citations: [{ paragraph: 0, label: text('Oriental Motor replacement guidance', 'Guía de sustitución de Oriental Motor'), href: 'https://faq.orientalmotor.com/can-i-use-capacitors-other-than-the-one-that-comes-with-the-ac-motor' }],
      },
      {
        id: 'voltage-frequency-and-temperature',
        heading: text('Match voltage, frequency and installed temperature', 'Compare tensión, frecuencia y temperatura de montaje'),
        paragraphs: [
          text('For a 250 VAC versus 450 VAC ceiling fan capacitor comparison, retain the specified VAC as the starting point. A higher voltage rating is a candidate where the equipment maker permits it and every other requirement matches. A lower voltage rating does not satisfy a higher specified rating. The capacitor terminal voltage also differs from the fan’s supply rating, Select from the component specification.', 'Al comparar condensadores de 250 VAC y 450 VAC, tome como referencia la tensión especificada para la pieza. Una tensión nominal superior es una opción cuando el fabricante del equipo la permite y coinciden los demás requisitos. Una tensión nominal inferior no satisface una especificación superior. La tensión entre los terminales del condensador puede diferir de la alimentación del ventilador, por lo que la selección debe basarse en la especificación del componente.'),
          text('Frequency affects the electrical load. For an ideal 5 µF capacitor, reactance calculated as 1 ÷ (2π × frequency × capacitance) is about 637 Ω at 50 Hz and 531 Ω at 60 Hz. These calculations describe the capacitor. Approval for either supply frequency still comes from the fan and control specifications, even when the replacement capacitor is marked 50/60 Hz.', 'La frecuencia afecta a la carga eléctrica. Para un condensador ideal de 5 µF, la reactancia calculada mediante 1 ÷ (2π × frecuencia × capacidad) es de unos 637 Ω a 50 Hz y 531 Ω a 60 Hz. Estos cálculos describen el condensador. La compatibilidad con cada frecuencia sigue dependiendo de las especificaciones del ventilador y del control, aunque el recambio lleve la indicación 50/60 Hz.'),
          text('Use the temperature at the measurement point specified for the capacitor. A switch housing can receive heat from the motor or light driver. An optional light kit belongs in the operating configuration used for a temperature assessment. The 40/70/21 marking visible on our CBB61 sample describes its climatic category. The ordered model’s data sheet supplies its actual operating limits and measurement basis.', 'Utilice la temperatura en el punto de medida especificado para el condensador. La carcasa del interruptor puede recibir calor del motor o del controlador de iluminación. Si existe un kit de luz opcional, debe formar parte de la configuración utilizada para evaluar la temperatura. La indicación 40/70/21 de nuestra muestra CBB61 describe su categoría climática. La ficha del modelo solicitado establece los límites de funcionamiento y el criterio de medida.'),
        ],
      },
      {
        id: 'prepare-the-replacement-request',
        heading: text('Prepare a replacement request the supplier can use', 'Prepare una solicitud de recambio completa'),
        paragraphs: [text('Keep the fan model and service diagram with the approved capacitor or harness reference. For a separately specified CBB61, send the section values, connection map, installed dimensions and quantity to HAN XING. Electrical or structural changes are reviewed by model. Where the fan maker specifies a complete control assembly, use that manufacturer’s service reference.', 'Conserve el modelo y esquema del ventilador junto a la referencia aprobada del condensador o mazo. Para un CBB61 especificado por separado, envíe a HAN XING los valores de las secciones, el mapa de conexiones, las dimensiones de montaje y la cantidad. Los cambios eléctricos o estructurales se estudian por modelo. Si el fabricante prescribe un conjunto de control completo, utilice su referencia de servicio.')],
        tables: [{
          caption: text('Ceiling fan capacitor replacement information', 'Datos para sustituir un condensador de ventilador de techo'),
          headers: [text('Item', 'Elemento'), text('Information to retain', 'Información que debe conservar')],
          rows: [
            [text('Fan and control', 'Ventilador y control'), text('Full model, revision, motor type and switch or receiver reference', 'Modelo completo, revisión, tipo de motor y referencia del interruptor o receptor')],
            [text('Capacitor sections', 'Secciones del condensador'), text('Each µF value, tolerance, VAC and two circuit endpoints', 'Valor en µF, tolerancia, VAC y dos extremos de cada sección')],
            [text('Harness and fit', 'Mazo y montaje'), text('Connector face, pin map, case dimensions, fixing and lead routing', 'Cara del conector, mapa de pines, dimensiones, fijación y recorrido de cables')],
            [text('Operating conditions', 'Condiciones de funcionamiento'), text('Run duty, approved frequency and temperature measurement point', 'Servicio de marcha, frecuencia admitida y punto de medida de temperatura')],
          ],
        }],
      },
    ],
    details: [],
  },
};
