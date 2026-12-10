const text = (en, es) => ({ en, es });

export default {
  sourceId: '18/正文-02-冷干机整机与压缩机备件识别.md',
  keywords: ['refrigerated air dryer capacitor replacement', 'refrigerated air dryer capacitor', 'dryer supply version', 'refrigerating compressor capacitor', 'condenser fan capacitor'],
  guide: {
    slug: 'refrigerated-air-dryer-capacitor-replacement', defaultSeries: 'CBB65', category: 'Compare & select',
    title: text('Refrigerated air dryer capacitor replacement by model and circuit', 'Sustitución de condensadores de secadores frigoríficos por modelo y circuito'),
    seoTitle: text('Refrigerated Air Dryer Capacitor Replacement by Model', 'Condensador de secador frigorífico por modelo'),
    summary: text('Identify a refrigerated air dryer capacitor by model, supply version and motor branch. Compare service references, connected fit and operating limits before ordering.', 'Identifique el condensador de un secador frigorífico por modelo, alimentación y rama del motor. Compare referencias, espacio conectado y límites de funcionamiento.'),
    answer: text('Use the refrigerated air dryer’s full model, serial number and supply version to identify its capacitor or electrical assembly. Then identify the motor branch on the wiring diagram. The dryer’s refrigerant compressor and condenser fan have their own service requirements. If the equipment maker permits a separate capacitor, match its specified µF, tolerance, duty, VAC and frequency, together with the connected fit and temperature limits.', 'Utilice el modelo completo, el número de serie y la versión de alimentación del secador frigorífico para identificar su condensador o conjunto eléctrico. Después identifique la rama del motor en el esquema. El compresor frigorífico y el ventilador del condensador tienen requisitos de recambio propios. Si el fabricante permite un condensador independiente, deben coincidir sus µF, tolerancia, servicio, VAC y frecuencia, además del espacio con conexiones y los límites de temperatura.'),
    sources: [
      { label: text('SMC IDFA refrigerated air dryer manual DOC1090580', 'SMC IDFA: manual de secadores frigoríficos DOC1090580'), href: 'https://www.smcworld.com/upfiles/manual/en-jp/files/DOC1090580.pdf' },
      { label: text('Sharpe Dryaire 6880 and 6885 instructions and parts', 'Sharpe Dryaire 6880 y 6885: instrucciones y piezas'), href: 'https://www.graco.com/content/dam/graco/tech_documents/manuals/310/310884/310884EN-E.pdf' },
      { label: text('HAN XING CBB65 run capacitor catalogue', 'Catálogo de condensadores de marcha CBB65 HAN XING'), href: '/products/cbb65-air-conditioner-capacitor/' },
    ],
    inquiry: {
      heading: text('Send a dryer capacitor requirement', 'Envíenos los requisitos del condensador de su secador'),
      note: text('Include the dryer model and supply, motor branch, approved component ratings, connected dimensions and quantity. Send the fitted compressor reference if it has been replaced.', 'Incluya el modelo y la alimentación del secador, la rama del motor, los valores aprobados, las dimensiones con conexiones y la cantidad. Si se sustituyó el compresor, envíe su referencia instalada.'),
      label: text('Request a run capacitor quote', 'Solicitar presupuesto de condensadores de marcha'), request: 'quote',
    },
    related: [
      { label: text('Capacitor dimensions and connections', 'Dimensiones y conexiones de condensadores'), href: '/resources/dimensions-terminals-mounting/' },
      { label: text('Single-run and dual-run arrangements', 'Disposiciones de marcha simples y dobles'), href: '/resources/single-vs-dual-run-capacitors/' },
    ],
    buyerGuideOrder: 13, buyerGuideOnly: true,
    buyerCardTitle: text('Refrigerated air dryer capacitor replacement', 'Recambios de condensadores para secadores frigoríficos'), publishedAt: '2026-12-05',
  },
  layout: {
    sections: [
      {
        id: 'identify-the-dryer',
        heading: text('Start with the dryer’s own identification plate', 'Empiece por la placa del propio secador'),
        paragraphs: [
          text('In a compressed-air installation, the plant air compressor supplies compressed air while the refrigerated dryer uses a separate refrigeration circuit to remove moisture. A service request for the dryer needs its asset number and plate. The plant compressor’s model does not identify the dryer’s refrigerating compressor capacitor.', 'En una instalación de aire comprimido, el compresor de la planta suministra el aire y el secador frigorífico utiliza otro circuito de refrigeración para retirar la humedad. La solicitud de recambio debe identificar el activo y la placa del secador. El modelo del compresor de la planta no identifica el condensador del compresor frigorífico del secador.'),
          text('Record the complete dryer model and suffix, serial number, volts, phase and frequency. Add the wiring revision and fitted compressor label. Two cabinets with the same model prefix can have different supply versions or options. Where a compressor has been replaced, retain the replacement-kit reference and work order with the original dryer record.', 'Registre el modelo completo y sufijo, el número de serie, la tensión, las fases y la frecuencia. Añada la revisión del esquema y la placa del compresor instalado. Dos equipos con el mismo prefijo pueden tener alimentaciones u opciones distintas. Si se cambió el compresor, conserve la referencia del kit y la orden de reparación junto a la documentación original del secador.'),
          text('Before opening the cabinet, the technician must follow the model’s electrical isolation and pressure safety procedures. Capacitors also require the specified discharge and absence-of-voltage verification before handling. A front-panel stop switch can leave the incoming supply energized. The service manual identifies the upstream isolation points.', 'Antes de abrir el armario, el técnico debe seguir los procedimientos de aislamiento eléctrico y seguridad de presión del modelo. Los condensadores también requieren la descarga y verificación de ausencia de tensión especificadas antes de manipularlos. El interruptor frontal puede dejar energizada la alimentación de entrada. El manual identifica los puntos de aislamiento aguas arriba.'),
        ],
      },
      {
        id: 'use-the-supply-specific-parts-row',
        heading: text('Use the parts row for the dryer supply version', 'Utilice la fila de piezas de la alimentación correspondiente'),
        paragraphs: [
          text('The Sharpe Dryaire 310884E manual lists a different run capacitor for the 115 V versions of models 6880 and 6885 than for their documented higher-voltage versions. The same table changes the compressor overload between supply versions even where the capacitor reference stays the same. Copy all requested items from the appropriate row.', 'El manual Sharpe Dryaire 310884E indica un condensador de marcha distinto para las versiones de 115 V de los modelos 6880 y 6885 respecto de las versiones documentadas de mayor tensión. La misma tabla cambia el protector del compresor según la alimentación, incluso cuando la referencia del condensador coincide. Tome cada pieza solicitada de la fila que corresponda.'),
          text('For a machine in the documented factory configuration, the original service number helps an authorized outlet identify the current spare or successor. The supply values below describe the dryer. They do not specify the µF, tolerance or capacitor VAC. Comparing a separate alternative requires the component specification and drawing as well.', 'En una máquina con la configuración de fábrica documentada, la referencia original permite al servicio autorizado identificar el recambio actual o su sucesor. Las tensiones siguientes describen la alimentación del secador. No especifican los µF, la tolerancia ni los VAC del condensador. Para comparar una alternativa independiente también se necesitan la especificación y el plano del componente.'),
        ],
        citations: [{ paragraph: 0, label: text('Sharpe parts list, page 13', 'Despiece Sharpe, página 13'), href: 'https://www.graco.com/content/dam/graco/tech_documents/manuals/310/310884/310884EN-E.pdf#page=13' }],
        tables: [{
          caption: text('Original run-capacitor references for Sharpe 6880 and 6885', 'Referencias originales de condensadores de marcha para Sharpe 6880 y 6885'),
          headers: [text('Dryer supply', 'Alimentación del secador'), text('Run capacitor reference', 'Referencia del condensador de marcha')],
          rows: [
            [text('115 V, single phase, 60 Hz', '115 V, monofásica, 60 Hz'), '5910.103.17'],
            [text('208–230 V, single phase, 60 Hz', '208–230 V, monofásica, 60 Hz'), '5910.103.18'],
            [text('220–240 V, single phase, 50 Hz', '220–240 V, monofásica, 50 Hz'), '5910.103.18'],
          ],
        }],
      },
      {
        id: 'trace-the-compressor-or-fan-branch',
        heading: text('Locate the compressor or condenser-fan branch', 'Localice la rama del compresor o del ventilador del condensador'),
        paragraphs: [
          text('Proximity to the compressor does not identify a capacitor’s circuit. On the SMC IDFA15E1-23 drawing in DOC1090580, C01 denotes the refrigerant compressor capacitor and C11 denotes the fan motor capacitor. These are schematic identifiers. They identify where to investigate. The service parts information supplies the orderable reference.', 'La cercanía al compresor no identifica el circuito de un condensador. En el esquema SMC IDFA15E1-23 del manual DOC1090580, C01 designa el condensador del compresor frigorífico y C11 el del ventilador. Son identificadores del esquema. Señalan la posición que debe investigarse. La documentación de recambios proporciona la referencia de compra.'),
          text('Read the symbols actually drawn for the exact model and option. A legend can cover components used elsewhere on the sheet. The standard IDFA6E-20 drawing on that page does not show those capacitor positions. An option-specific diagram can also use different starting equipment. Include the model suffix when requesting the service sheet.', 'Lea los símbolos dibujados para el modelo y la opción exactos. Una leyenda puede incluir componentes utilizados en otra parte de la página. El esquema estándar IDFA6E-20 de esa página no muestra esas posiciones de condensador. El esquema de una opción también puede utilizar otros equipos de arranque. Incluya el sufijo al solicitar la documentación de servicio.'),
          text('A fan that stops while the compressor continues running can be part of the dryer’s normal control sequence. For the models covered by DOC1090580, SMC also specifies at least three minutes before restart after stopping. That interval concerns the dryer’s operation. It cannot be used as a capacitor discharge time or as its duty-cycle rating.', 'Que el ventilador se detenga mientras el compresor continúa funcionando puede formar parte de la regulación normal del secador. Para los modelos cubiertos por DOC1090580, SMC también exige esperar al menos tres minutos antes de volver a arrancar. Ese intervalo pertenece al funcionamiento del secador. No sirve como tiempo de descarga ni como valor del ciclo de servicio del condensador.'),
        ],
        citations: [{ paragraph: 0, label: text('SMC IDFA diagrams and operation manual', 'SMC IDFA: esquemas y manual de funcionamiento'), href: 'https://www.smcworld.com/upfiles/manual/en-jp/files/DOC1090580.pdf' }],
      },
      {
        id: 'allow-for-connected-clearance',
        heading: text('Allow for the connected part, bracket and cover', 'Prevea el espacio de la pieza conectada, el soporte y la tapa'),
        paragraphs: [
          text('Measure the installed envelope from the bracket seat to the nearest obstruction with connectors, insulating covers and lead bends included. A bare can can clear a refrigerant pipe while its seated connector touches it. For a strap mount, the drawing also needs the permitted clamping zone. A diameter match alone does not establish a secure installation.', 'Mida el espacio desde el apoyo del soporte hasta el obstáculo más cercano, incluidos los conectores, las protecciones aislantes y las curvas de los cables. La carcasa sin conectar puede librar una tubería de refrigerante mientras el conector montado la toca. Si se utiliza una abrazadera, el plano también debe indicar la zona de sujeción permitida. La coincidencia del diámetro por sí sola no garantiza el montaje.'),
          text('A terminal-end view should identify blade width, thickness, spacing and shared electrical nodes. If the replacement arrives as an electrical pack, the quotation should identify which leads, terminal cover, bracket and starting accessories are included. Keep any items supplied separately on their own purchase lines.', 'La vista de terminales debe indicar la anchura, el espesor y la separación de las palas, además de los nodos eléctricos compartidos. Si el recambio llega como conjunto eléctrico, el presupuesto debe identificar los cables, la tapa de terminales, el soporte y los accesorios de arranque incluidos. Las piezas suministradas por separado deben tener sus propias líneas de compra.'),
        ],
      },
      {
        id: 'use-the-capacitor-temperature-basis',
        heading: text('Use the capacitor’s own temperature limit', 'Utilice el límite de temperatura del propio condensador'),
        paragraphs: [
          text('A dryer’s ambient rating describes its installation environment. The capacitor specification defines the permissible temperature at its stated measurement point. Air entering the cabinet and the surface of a can beside the compressor can have different temperatures. A cold-start room reading cannot approve a part that fails late in a hot shift.', 'La temperatura ambiente admisible del secador describe su entorno de instalación. La especificación del condensador define la temperatura permitida en el punto de medida indicado. El aire de entrada y la superficie de una carcasa junto al compresor pueden estar a temperaturas distintas. Una lectura de ambiente con la máquina fría no permite aprobar una pieza que falla al final de un turno caluroso.'),
          text('A qualified technician sets up the measurement under the equipment’s service procedures, then uses the permitted operating conditions with covers and guards fitted. The result needs its sensor position, load and airflow conditions. Preserve those conditions with the replacement drawing so a later relocation of the bracket can be reviewed against the same basis.', 'Un técnico cualificado debe preparar la medida siguiendo los procedimientos de servicio y realizarla en las condiciones permitidas, con tapas y protecciones instaladas. El resultado debe incluir la posición del sensor, la carga y las condiciones de ventilación. Conserve esos datos con el plano del recambio para poder evaluar un cambio posterior de ubicación del soporte.'),
        ],
      },
      {
        id: 'order-the-approved-part',
        heading: text('Order the approved part or permitted separate capacitor', 'Pida el recambio aprobado o el condensador independiente permitido'),
        paragraphs: [
          text('Use the service outlet for an OEM-specified assembly or an unresolved supersession. For a separate run capacitor the equipment maker permits, send HAN XING the circuit role, component ratings, connected drawing and quantity. Our CBB65 range provides constructions to review against that requirement. A catalogue range does not establish an approved spare for a named dryer.', 'Acuda al servicio de recambios cuando se prescriba un conjunto original o falte resolver una referencia sucesora. Para un condensador de marcha independiente permitido, envíe a HAN XING su función, valores, plano con conexiones y cantidad. Nuestra gama CBB65 ofrece construcciones que pueden estudiarse frente a ese requisito. El rango de un catálogo no acredita un recambio aprobado para un secador concreto.'),
          text('Keep the installed revision, batch identity and return-to-service record with the dryer asset. The equipment manual supplies the restart, pressure, drain and leak checks for that model. If the compressor was changed, retain its kit record too so the next parts request describes the machine as it is now.', 'Guarde la revisión instalada, la identificación del lote y el registro de puesta en servicio con el activo. El manual proporciona las verificaciones de rearranque, presión, drenaje y fugas de ese modelo. Si se cambió el compresor, conserve también el registro del kit para que la siguiente solicitud describa la máquina tal como está instalada.'),
        ],
      },
    ], details: [],
  },
};
