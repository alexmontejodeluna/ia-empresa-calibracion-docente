# La misma nota, ¿la misma decisión?

[![Comprobaciones](https://github.com/alexmontejodeluna/ia-empresa-calibracion-docente/actions/workflows/ci.yml/badge.svg)](https://github.com/alexmontejodeluna/ia-empresa-calibracion-docente/actions/workflows/ci.yml)
[Licencia MIT](LICENSE) · **Alejandro Montejo de Luna** · IA aplicada a empresas

**Dos docentes dan un 6/8. Solo uno considera logrado el objetivo.** El ejemplo sirve para ensayar una reunión de coordinación antes de que dos grupos reciban instrucciones distintas. El material incluye un programa de 10 horas, un caso de compras para trabajar con Claude o en papel, una rúbrica y una herramienta local para contrastar dos correcciones independientes.

**[Abrir el taller en el navegador](https://alexmontejodeluna.github.io/ia-empresa-calibracion-docente/)** · **[Ficha imprimible y solución (PDF)](FICHA-CALIBRACION.pdf)**

Para corregir en equipo, reparte la primera página y reserva la segunda para contrastar las dos lecturas de P01.

Para una demostración, elige **3 · Comparar lecturas → Ensayar con datos sintéticos**. Busca P01 y pregunta qué evidencia falta para que ambas lecturas den por logrado el objetivo.

**[Descargar el taller interactivo](https://github.com/alexmontejodeluna/ia-empresa-calibracion-docente/raw/refs/heads/main/aula.html)** · [Programa y coordinación](PROGRAMA.md) · [Caso y plantilla](CASO.md) · [Resultados verificables](resultados.json)

Guarda `aula.html` y ábrelo en el navegador. Pulsa **3 · Comparar lecturas → Ensayar con datos sintéticos**. Despliega P01 y señala la frase que te haría cambiar de criterio.

![P01 suma seis de ocho en ambas correcciones simuladas. El criterio de incertidumbre recibe dos puntos y uno respectivamente.](calibracion.svg)

## La decisión que se enseña

Hay que solicitar 120 unidades para dentro de cinco días. El coste conocido más bajo en plazo es A con 1.053 €. C cuesta 972 € más un porte sin confirmar. **Con 81 € de porte empatan.** Un céntimo a cada lado cambia la recomendación. La opción D cuesta 983 € y llega tarde. La tarea consiste en pedir el dato que falta, justificar la alternativa y dejar la aprobación en manos de una persona.

## La decisión que coordina el profesorado

Cada lectura valora datos (D), cálculo (C), incertidumbre (I) y responsabilidad (R) de 0 a 2. La regla de logro propuesta exige 6/8 como mínimo y 2 tanto en I como en R. En P01, el vector (1, 1, 2, 2) supera la regla. El vector (2, 1, 1, 2) no la supera. Una media de totales ocultaría el desacuerdo.

| Comprobación en 12 respuestas sintéticas | Resultado de dos lecturas simuladas |
| --- | --- |
| Al menos un criterio distinto | 8 casos |
| Misma suma | 5 casos, uno con desglose diferente (P01) |
| Cambia la decisión de logro | 3 casos · P01, P09 y P11 |
| Desacuerdos por criterio | D · 1, C · 2, I · 4, R · 2 |

**Límite esencial.** Las fichas, las respuestas y las dos matrices son inventadas y contienen discrepancias deliberadas. No se han recogido notas humanas, entregas reales ni salidas de Claude. El ejercicio comprueba la lógica de una rúbrica y no mide fiabilidad docente, precisión de un modelo ni mejora del aprendizaje.

## Cómo usarlo con un equipo

1. Dos personas abren copias independientes. Cada una usa «Puntuar a ciegas» y descarga su JSON antes de cerrar. La aplicación no guarda el progreso al recargar.
2. En «Comparar lecturas» se importan ambos archivos. Se comprueba versión, orden de casos y criterios, dimensiones y rango. Las personas se encargan de garantizar la independencia. El modo a ciegas oculta la otra corrección durante la tarea, sin bloquear el acceso al ejemplo.
3. Imprimid el contraste y documentad qué expresión requiere la rúbrica. Repetid con un ejemplo nuevo. No subáis archivos de participantes a GitHub.

## Reproducción técnica

Desde la raíz con Node.js 24, sin dependencias:

```sh
node generar.mjs
node --test
```

[El motor](taller.mjs) contiene el plan, los datos, los criterios y las dos matrices. Los importes se expresan en céntimos enteros. [Las pruebas](taller.test.mjs) recorren cada céntimo de 0 a 200 euros, comprueban casos límite de evaluación y archivos incompatibles. CI regenera HTML y JSON y exige que coincidan con el repositorio. La simulación se ejecuta en local sin claves ni llamadas a servicios externos.

**English.** A facilitator kit for a business AI course. Instructors can independently score fictional purchasing memos, compare criterion-level decisions and agree on the evidence required before the next class. All bundled ratings are synthetic.
