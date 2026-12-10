const text = (en, es) => ({ en, es });

export default {
  sourceId: '17/正文-01-空调按机型交叉查件与额定匹配.md',
  preservedText: ['WSA2BD4M1SN30K', 'WSA2BD4M1SN36K'],
  keywords: ['air conditioner capacitor replacement by model', 'air conditioner capacitor part number cross reference', 'air conditioner start vs run capacitor', 'air conditioner capacitor compressor fan values', 'inverter air conditioner motor capacitor compatibility'],
  guide: {
    slug: 'air-conditioner-capacitor-replacement-by-model', defaultSeries: 'CBB65', category: 'Compare & select',
    title: text('Air conditioner capacitor replacement by model and motor', 'Sustitución de condensadores de aire acondicionado por modelo y motor'),
    seoTitle: text('Air Conditioner Capacitor Replacement by Unit and Motor', 'Condensador de aire acondicionado por modelo y motor'),
    summary: text('Match an AC capacitor to the full outdoor-unit model and fitted motor. Compare service part numbers, compressor and fan µF, start duty and approved VAC.', 'Identifique el condensador por el modelo completo de la unidad exterior y el motor instalado. Compare referencias, µF del compresor y ventilador, servicio y VAC.'),
    answer: text('The correct air conditioner capacitor follows the full outdoor-unit model, serial number and the compressor or fan fitted today. Use those references to find the service part and its circuit position. For a run capacitor, retain the specified nominal µF and tolerance on each section. Match VAC by default, with a higher rating considered only where the equipment maker permits it. A start kit and an inverter power-board component have separate specifications and service references.', 'El condensador correcto depende del modelo completo, el número de serie y el compresor o ventilador que estén instalados. Utilice esas referencias para localizar el recambio y su posición en el circuito. En un condensador de marcha, mantenga los µF nominales y la tolerancia de cada sección. Conserve los VAC especificados y considere una tensión nominal superior únicamente cuando lo permita el fabricante del equipo. Los kits de arranque y los componentes de placas inverter tienen especificaciones y referencias propias.'),
    sources: [
      { label: text('Nortek D3095180 replacement-parts list', 'Nortek D3095180: lista de recambios'), href: 'https://assets.reznorhvac.com/download/E7F7BA7D-2E2E-36A9-6535-54E96DF5A67C' },
      { label: text('Lennox ML18XC2 installation instructions', 'Lennox ML18XC2: instrucciones de instalación'), href: 'https://www.lennox.com/dA/0e6d492f97/100051.pdf' },
      { label: text('Daikin RMXS48LVJU service manual', 'Daikin RMXS48LVJU: manual de servicio'), href: 'https://cdn.daikincloud.io/PIM/Assets/Documents/SM-SiUS181305E.pdf' },
      { label: text('HAN XING CBB65 motor run capacitors', 'Condensadores de marcha CBB65 HAN XING'), href: '/products/cbb65-air-conditioner-capacitor/' },
    ],
    inquiry: {
      heading: text('Request an HVAC capacitor quote', 'Solicite un presupuesto de condensadores para climatización'),
      note: text('Send the approved service reference or component specification, both section values where applicable, terminal drawing, installed dimensions and quantity.', 'Envíe la referencia de recambio aprobada o la especificación del componente, los valores de ambas secciones cuando corresponda, el plano de terminales, las dimensiones de montaje y la cantidad.'),
      label: text('Request a capacitor quote', 'Solicitar presupuesto de condensadores'), request: 'quote',
    },
    related: [
      { label: text('Single-run and dual-run capacitors', 'Condensadores de marcha simples y dobles'), href: '/resources/single-vs-dual-run-capacitors/' },
      { label: text('Capacitance and voltage compatibility', 'Compatibilidad de capacidad y tensión'), href: '/resources/capacitance-voltage-guide/' },
    ],
    buyerGuideOrder: 12, buyerGuideOnly: true,
    buyerCardTitle: text('AC capacitor replacement by model', 'Condensadores de aire acondicionado por modelo'), publishedAt: '2026-12-05',
  },
  layout: {
    sections: [
      {
        id: 'read-the-complete-model',
        heading: text('Keep the suffix on the outdoor-unit model', 'Conserve el sufijo del modelo de la unidad exterior'),
        paragraphs: [
          text('The last characters on a model plate can change the capacitor order. Nortek’s D3095180 parts list gives different capacitor and motor references for the WSA2BD4M1SN30K and WSA2BD4M1SN36K. Both use the same listed outdoor coil. A shared cabinet or coil therefore cannot establish which capacitor belongs in the unit.', 'Los últimos caracteres de la placa pueden cambiar el condensador que debe pedirse. El despiece Nortek D3095180 asigna diferentes referencias de condensador y motor a WSA2BD4M1SN30K y WSA2BD4M1SN36K. Ambos utilizan la misma referencia de batería exterior. Compartir carcasa o batería no determina qué condensador corresponde a la unidad.'),
          text('The part numbers below identify the original service items for these documented configurations. They do not disclose the capacitor’s electrical rating. A proposed equivalent still needs the applicable component specification. Retain the full model and serial range when a parts supplier names an approved successor.', 'Las referencias siguientes identifican los recambios originales de estas configuraciones documentadas. No indican los valores eléctricos del condensador. Para proponer un equivalente sigue siendo necesaria la especificación correspondiente. Conserve el modelo completo y el intervalo de números de serie cuando el proveedor indique una referencia sucesora aprobada.'),
        ],
        citations: [{ paragraph: 0, label: text('Nortek parts list, page 3', 'Lista de piezas Nortek, página 3'), href: 'https://assets.reznorhvac.com/download/E7F7BA7D-2E2E-36A9-6535-54E96DF5A67C#page=3' }],
        tables: [{
          caption: text('Two model suffixes with different original capacitor references', 'Dos sufijos de modelo con distintas referencias originales de condensador'),
          headers: [text('Outdoor unit', 'Unidad exterior'), text('Capacitor', 'Condensador'), text('Compressor', 'Compresor'), text('Outdoor fan motor', 'Motor del ventilador exterior')],
          rows: [['WSA2BD4M1SN30K', '01-0084', '921425', '621919'], ['WSA2BD4M1SN36K', '01-0271', '921427', '621917']],
        }],
      },
      {
        id: 'identify-the-fitted-motor',
        heading: text('Read the motor plates as well as the cabinet plate', 'Lea las placas de los motores además de la de la unidad'),
        paragraphs: [
          text('The factory parts list describes the unit as built. An approved replacement condenser fan can bring its own run-capacitor requirement and wiring sheet. Keep that motor model and its service instruction with the cabinet record. Ordering the original can by the outdoor-unit label alone can miss the change made during the earlier repair.', 'El despiece de fábrica describe la unidad tal como se fabricó. Un ventilador de condensación de sustitución aprobado puede requerir su propio condensador y esquema. Guarde el modelo del motor y sus instrucciones de servicio junto a la documentación de la unidad. Pedir la pieza original usando solo la placa exterior puede pasar por alto un cambio realizado en una reparación anterior.'),
          text('A cross-reference should connect the old part number, approved successor, motor requirement and applicable serial coverage. Diagram labels such as C12 identify a position in the drawing. The orderable reference comes from the relevant parts list. Keeping both references on the repair ticket makes the next purchase traceable.', 'Una tabla de equivalencias debe relacionar la referencia anterior, la sucesora aprobada, el requisito del motor y los números de serie cubiertos. Una etiqueta como C12 identifica una posición del esquema. La referencia para pedir la pieza procede del despiece correspondiente. Conservar ambas en la orden de reparación permite seguir el historial en la siguiente compra.'),
        ],
      },
      {
        id: 'distinguish-run-start-and-drive',
        heading: text('Distinguish run sections, start assistance and drive components', 'Distinga las secciones de marcha, la ayuda al arranque y los componentes del accionamiento'),
        paragraphs: [
          text('A single-run capacitor serves one specified motor circuit. A dual-run capacitor contains two run sections, commonly for the compressor and condenser fan, sharing a common terminal. Some equipment uses separately housed run capacitors. The actual drawing determines which arrangement is present and whether a compressor capacitor is required at all.', 'Un condensador de marcha simple sirve a un circuito de motor determinado. Uno doble contiene dos secciones de marcha, habitualmente para el compresor y el ventilador del condensador, con un terminal común. Otros equipos utilizan condensadores de marcha separados. El esquema determina qué disposición existe y si el compresor requiere condensador.'),
          text('A start capacitor operates through the specified switching device and leaves its start branch as the motor accelerates. When an optional start kit is fitted, record the capacitor and relay references together. Its on-time and restart limits come from the selected kit and compressor instructions. Increasing the microfarads on the run position does not create an approved start kit.', 'Un condensador de arranque funciona mediante el dispositivo de conmutación especificado y sale de su rama de arranque cuando el motor acelera. Si hay un kit opcional, registre conjuntamente las referencias del condensador y del relé. Los límites de conexión y rearranque proceden del kit elegido y de las instrucciones del compresor. Aumentar los microfaradios en la posición de marcha no constituye un kit de arranque aprobado.'),
          text('An inverter unit needs a separate parts lookup for the diagnosed drive or motor. Daikin’s RMXS48LVJU service information distinguishes the compressor drive from DC fan connections and power-circuit components. Identify the position and listed service assembly before considering a conventional CBB65. The equipment’s stored-energy discharge procedure also applies to work on the drive.', 'En una unidad inverter hay que buscar por separado el recambio del accionamiento o motor diagnosticado. La información de servicio Daikin RMXS48LVJU distingue el accionamiento del compresor, las conexiones de los ventiladores de CC y los componentes de potencia. Identifique la posición y el conjunto de recambio antes de considerar un CBB65 convencional. En los trabajos sobre el accionamiento también se aplica el procedimiento del equipo para descargar la energía almacenada.'),
        ],
        citations: [{ paragraph: 2, label: text('Daikin service information', 'Información de servicio Daikin'), href: 'https://cdn.daikincloud.io/PIM/Assets/Documents/SM-SiUS181305E.pdf' }],
      },
      {
        id: 'match-both-section-values',
        heading: text('Match compressor and fan values separately', 'Compare por separado los valores del compresor y del ventilador'),
        paragraphs: [
          text('Keep the nominal capacitance, tolerance and assigned motor in separate fields for each section. A 50+5 µF can gives two values. Adding them together discards the motor assignments. In the conventional C, HERM and FAN arrangement, the drawing identifies the compressor section between C and HERM and the fan section between C and FAN.', 'Registre por separado la capacidad nominal, la tolerancia y el motor asignado a cada sección. Una carcasa marcada 50+5 µF contiene dos valores. Sumarlos elimina la asignación a los motores. En la disposición convencional C, HERM y FAN, el esquema identifica la sección del compresor entre C y HERM y la del ventilador entre C y FAN.'),
          text('Our photographed 50+5 µF CBB65 sample is marked ±5%, 450 VAC and 50/60 Hz. Its calculated capacitance bands are 47.50–52.50 µF for the 50 µF section and 4.75–5.25 µF for the 5 µF section, under the specified measurement conditions. Those figures describe that sample label and provide a calculation example. They do not establish the requirement for the Nortek or Daikin units discussed above.', 'Nuestra muestra fotografiada de CBB65 de 50+5 µF lleva las indicaciones ±5%, 450 VAC y 50/60 Hz. Los intervalos calculados son 47.50–52.50 µF para la sección de 50 µF y 4.75–5.25 µF para la de 5 µF, bajo las condiciones de medida especificadas. Estas cifras describen la etiqueta de esa muestra y sirven como ejemplo de cálculo. No establecen los requisitos de las unidades Nortek o Daikin mencionadas.'),
          text('A 45+10 µF pair also totals 55 µF. In place of 50+5 µF it would remove 5 µF from one branch and add 5 µF to the other. Both assignments would be wrong. If a replacement fan requires a revised value, follow its approved installation instructions for the fan branch while retaining the compressor requirement.', 'Una combinación de 45+10 µF también suma 55 µF. En lugar de 50+5 µF, reduciría una rama en 5 µF y aumentaría la otra en 5 µF. Ambas asignaciones serían incorrectas. Si un ventilador de sustitución exige otro valor, siga sus instrucciones aprobadas para esa rama y mantenga el requisito del compresor.'),
        ],
      },
      {
        id: 'voltage-and-connected-fit',
        heading: text('Evaluate 370, 440 and 450 VAC with the installed fit', 'Evalúe 370, 440 y 450 VAC junto con el montaje completo'),
        paragraphs: [
          text('A 440 or 450 VAC run capacitor is a replacement candidate for a 370 VAC position when the equipment maker allows that rating. Nominal µF, tolerance, run duty and frequency must still match. A 370 VAC part does not meet a position requiring 440 or 450 VAC. The supply voltage on the outdoor-unit plate does not determine the component voltage across the capacitor terminals.', 'Un condensador de marcha de 440 o 450 VAC puede ser candidato para una posición de 370 VAC cuando el fabricante del equipo permite esa tensión nominal. Deben seguir coincidiendo los µF nominales, la tolerancia, el servicio de marcha y la frecuencia. Una pieza de 370 VAC no satisface una posición que exige 440 o 450 VAC. La alimentación de la placa exterior no determina la tensión entre los terminales del condensador.'),
          text('The installed envelope includes the bracket, connected terminals, sleeves and first lead bend. A taller can can fit the clamp yet interfere with the cover after its connectors are seated. Use the drawing for the exact single-run or dual-run model. Dimensions for another construction in the same family cannot approve that space.', 'El espacio de montaje incluye el soporte, los terminales conectados, las fundas y la primera curva de los cables. Una carcasa más alta puede entrar en la abrazadera e impedir cerrar la tapa con los conectores colocados. Utilice el plano del modelo simple o doble exacto. Las dimensiones de otra construcción de la misma familia no sirven para aprobar ese espacio.'),
          text('A qualified technician must isolate the equipment, verify absence of voltage and discharge the capacitor according to the unit maker’s procedure before measurement or replacement. Record each section’s reading and terminal pair separately. A reading within tolerance provides a condition check under that method. The purchase specification continues to use the approved nominal values.', 'Un técnico cualificado debe aislar el equipo, verificar la ausencia de tensión y descargar el condensador siguiendo el procedimiento del fabricante antes de medirlo o sustituirlo. Registre por separado la lectura y el par de terminales de cada sección. Una lectura dentro de tolerancia permite evaluar su estado con ese método. El pedido sigue utilizando los valores nominales aprobados.'),
        ],
      },
      {
        id: 'send-an-orderable-requirement',
        heading: text('Turn the diagnosis into an orderable requirement', 'Convierta el diagnóstico en una especificación de compra'),
        paragraphs: [
          text('Send the unit and fitted motor plates, the applicable diagram and the approved service part number. Put an optional start kit or drive component on its own order line. For a permitted separate capacitor, HAN XING can review the stated ratings, terminal drawing, mounting dimensions and quantity against its run or start models. An OEM-mandated assembly follows the equipment maker’s service reference.', 'Envíe las placas de la unidad y de los motores instalados, el esquema aplicable y la referencia de recambio aprobada. Los kits de arranque opcionales y los componentes del accionamiento deben tener su propia línea de pedido. Para un condensador independiente permitido, HAN XING puede estudiar los valores, el plano de terminales, las dimensiones y la cantidad frente a sus modelos de marcha o arranque. Si se prescribe un conjunto original, utilice la referencia de servicio del fabricante del equipo.'),
        ],
      },
    ], details: [],
  },
};
