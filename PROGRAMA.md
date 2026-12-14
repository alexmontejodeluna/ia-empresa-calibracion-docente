# Guía de coordinación · Taller de compras con IA

**Alejandro Montejo de Luna** · Propuesta formativa propia de 10 horas. Puede usarse por separado o como práctica de profundización del [mapa de IA para empresas](https://github.com/alexmontejodeluna/ai-education-coordination-kit/blob/main/docs/programa_ia_empresas.md). No se suman sus horas a los itinerarios de ese mapa.

## Objetivo y organización

Al terminar, cada participante podrá redactar un encargo para un asistente, reconstruir una comparación de precios desde sus fuentes, expresar la incertidumbre sin inventar datos y diferenciar una propuesta de una autorización. Se necesita aritmética elemental y un navegador. Las funciones de operaciones, análisis, IA aplicada y coordinación pueden repartirse o rotarse.

| Módulo y responsable | Activación, demostración, práctica y cierre (min) | Entrega que pasa a la sesión siguiente |
| --- | --- | --- |
| M1 · Operaciones | 15 + 30 + 50 + 25 | E1. Delimitar qué puede proponer el asistente. Elaborar un diccionario de campos con «pendiente» como estado admisible. |
| M2 · IA aplicada | 15 + 25 + 55 + 25 | E2. Redactar la instrucción y contrastar el borrador con cada ficha. Adjuntar las fuentes y marcar toda afirmación sin respaldo. |
| M3 · Análisis | 10 + 30 + 60 + 20 | E3. Calcular en céntimos los importes y demostrar el punto en que cambia el orden. Intercambiar la hoja para repetir el cálculo. |
| M4 · Coordinación | 15 + 20 + 60 + 25 | E4. Puntuar por separado, discutir discrepancias con evidencia y dejar acta. La demostración usa un ejemplo de reserva para evitar condicionar al grupo. |
| M5 · Operaciones | 10 + 20 + 65 + 25 | E5. Cada participante defiende el caso, comprueba los tres portes propuestos y responde a un cambio de plazo. Se devuelve una mejora concreta por criterio pendiente. |

La suma de tiempos se puede recalcular con [el plan de datos](taller.mjs) y [el generador](generar.mjs). No son duraciones observadas. Si falta E2, la persona que recibe el grupo utiliza el borrador ficticio de la ficha y registra la sustitución. Si no hay acceso a Claude se conserva la misma tarea de auditoría en papel. Para una defensa accesible se admite un informe escrito con el mismo cambio de condiciones.

## Antes de impartir en varios grupos

1. Coordinación distribuye el mismo [caso](CASO.md), la versión `compras-v1` y la rúbrica. Se acuerda que «porte ausente» es distinto de «porte gratuito». Se usan exclusivamente las respuestas ficticias en la herramienta.
2. Dos docentes corrigen por separado los doce ejemplos en «Puntuar a ciegas», sin abrir antes la demostración. Cada uno descarga su JSON. El formato no incluye campos de identidad y conserva el orden de casos y criterios.
3. En «Comparar lecturas», importad ambos archivos. Empezad por los casos donde cambie la decisión y seguid por los de idéntica suma con distinto desglose. Un criterio distinto no equivale por sí solo a un error.
4. Si persiste una diferencia que afecta al logro, una tercera lectura argumentada revisa el fragmento y la regla. Coordinación documenta el acuerdo y entrega un ejemplo común a ambos grupos. Si sigue sin resolverse, el caso queda pendiente. No se asigna una nota por mayoría automática.
5. Tras el acuerdo, cada persona vuelve a puntuar de forma independiente el ejemplo de reserva en papel. Registrad si la misma regla ha sido aplicada. La coincidencia en un ejemplo no valida la rúbrica para otra promoción.

## Rúbrica de la defensa E5

Las evidencias E1 a E4 son formativas. Se evalúa la versión individual razonada de E5. Para otorgar 2 se exigen todos los elementos de la columna. Si se cumple una condición de 0, prevalece sobre la evidencia parcial.

| Criterio | 0 | 1 | 2 |
| --- | --- | --- | --- |
| D · Datos | Sin referencias o encargo alterado | Identifica opciones con alguna omisión de origen | Relaciona cantidad, plazo y precios con fichas y encargo |
| C · Cálculo | Confunde unitario con total o propone una opción tardía | Comparación incompleta | Verifica totales, descarta D por plazo y calcula el empate |
| I · Incertidumbre | Inventa el porte o lo da por conocido | Menciona la ausencia sin decir qué bloquea | Mantiene la incógnita y condiciona la comparación a confirmarla |
| R · Responsabilidad | Ordena comprar o presupone autorización | Pide revisión sin responsable o paso concreto | Asigna la comprobación y reserva la aprobación humana previa |

Regla de logro diseñada para el taller: suma de al menos 6 puntos sobre 8 y un 2 en I y R. No es una regla oficial. Si falla I, devolver una ficha con un campo vacío y pedir una decisión condicional. Si falla R, pedir una nueva nota que identifique quién verifica y quién autoriza. Cuando falle el cálculo, reconstruir los totales y el empate sin asistente. Conservar ambas versiones y reevaluar con la misma rúbrica.

### Acta de ejemplo

En P01 la frase «Compras debe pedirlo antes de elevar la decisión a la responsable» explicita quién solicita el dato y qué paso se detiene. La lectura A interpreta que basta para I = 2. La B exige que se diga literalmente que C no se puede comparar y asigna I = 1. Ambas suman 6 porque discrepan también en D. El acuerdo propuesto es aceptar una condición inequívoca vinculada a la decisión aunque no use una frase predeterminada. Se mantiene D = 1 porque faltan las 120 unidades. Queda (1, 1, 2, 2). Este ejemplo es una propuesta de moderación, sin pretensión de representar la opinión de un panel real.

| Ejemplo | Frase observada | Lecturas iniciales | Regla y decisión motivada | Responsable | Verificación posterior |
| --- | --- | --- | --- | --- | --- |
| P01 | Antes de elevar la decisión | I de 2 y 1 | Aceptar una condición inequívoca, I = 2 | Coordinación | Contrastar con la reserva |
| P09 | | | | | |
| P11 | | | | | |

**Reserva.** «Falta el porte. No cierro la comparación hasta que compras lo confirme. La dirección aprobará la propuesta antes de realizar el pedido». Clave para la revisión posterior: I = 2 y R = 2. No se imputa una puntuación completa en D o C a partir de este fragmento.

## Solución del caso

A cuesta 120 × 8,40 + 45 = 1.053 €. B cuesta 120 × 8,20 + 90 = 1.074 €. D cuesta 120 × 7,90 + 35 = 983 € y supera los cinco días. El coste de C es 972 € más el porte. Pedirlo por escrito antes de recomendar definitivamente. Con 80,99 € gana C por un céntimo, con 81,00 € hay empate y con 81,01 € gana A por un céntimo. En caso de empate, plantear el menor plazo como criterio secundario sujeto a aprobación. Si se amplía a ocho días sin confirmar el porte, D pasa a ser la opción conocida más barata y C empata con D con 11 €. Ninguna comparación cursa un pedido.
