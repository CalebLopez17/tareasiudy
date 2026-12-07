# Alineación con los Problemas de Atención Nacional

**Proyecto:** Simulador de Gestión de Mantenimiento para Reducir el Consumo Energético en WEC WCF
**Área:** Mantenimiento (TLM)
**Documento:** Justificación de pertinencia pública, versión 1.0

---

## 1. Introducción

La lista de problemas de atención nacional de México incluye quince temas, entre ellos inseguridad, corrupción, pobreza, educación, salud, empleo, cambio climático, transporte, derechos humanos, agua, vivienda, discriminación, impunidad, desperdicio de alimentos y falta de inversión en ciencia y tecnología.

Este proyecto se vincula con el problema de **cambio climático y contaminación**, en particular con el uso eficiente de la energía en la industria. No pretende resolver el problema completo, pero sí aportar una herramienta que ayude a una organización a tomar decisiones de mantenimiento con criterios ambientales y económicos.

## 2. Problema seleccionado

**Cambio climático y contaminación**

El problema se manifiesta en deforestación, contaminación del aire y del agua, y sobreexplotación de recursos. Una de sus causas es el consumo innecesario de energía en procesos productivos que operan por debajo de su eficiencia óptima.

En el ámbito industrial, un equipo con mantenimiento deficiente consume más electricidad para producir lo mismo. Esa energía adicional proviene, en buena medida, de plantas que queman combustibles fósiles, por lo que el desperdicio se convierte en emisiones de CO₂.

## 3. Vínculo con el proyecto

El simulador compara dos estrategias de mantenimiento sobre el mismo parque de equipos:

| Escenario | Descripción |
|---|---|
| Reactiva | Se interviene el equipo después de la falla. El consumo y las paradas son mayores. |
| Preventiva | Se ejecuta un programa planificado. Mejora la eficiencia y disminuye las fallas. |

Con los parámetros del escenario base, el modelo estima:

- 42,000 kWh menos de consumo eléctrico al año.
- 18.1 toneladas menos de CO₂, equivalentes a un 7% de reducción.
- 30% menos fallas y 144 horas de parada evitadas.
- Un ahorro anual de $305,100 después de pagar el programa preventivo.

Estos resultados no son mediciones de campo. Son estimaciones construidas con supuestos explícitos, útiles para comparar alternativas y para justificar la necesidad de medir el consumo real.

## 4. Contribución al problema nacional

| Función del sistema | Contribución |
|---|---|
| Comparación de escenarios | Hace visible el costo ambiental de mantener la operación reactiva. |
| Cálculo de emisiones | Traduce el ahorro eléctrico a toneladas de CO₂, un indicador que la gerencia puede comunicar. |
| Análisis de costo total | Muestra que el mantenimiento preventivo no es solo un gasto, sino una inversión con retorno. |
| Parámetros ajustables | Permite adaptar el modelo a otras áreas o plantas con solo cambiar los datos de entrada. |

La contribución es indirecta. El software no reduce emisiones por sí mismo; lo que hace es estimar el efecto de una decisión de mantenimiento y ponerla en términos de energía, emisiones y dinero. La reducción real depende de que el programa se ejecute y de que existan mediciones que confirmen el modelo.

## 5. Relación con los objetivos de desarrollo sostenible

| ODS | Relación |
|---|---|
| ODS 7: Energía asequible y no contaminante | Menor consumo eléctrico por unidad producida. |
| ODS 9: Industria, innovación e infraestructura | Digitalización de la gestión de mantenimiento y del análisis de eficiencia. |
| ODS 12: Producción y consumo responsables | Menos desperdicio por fallas y reprocesos. |
| ODS 13: Acción por el clima | Estimación de emisiones evitadas y base para programas de reducción. |

## 6. Alcance y limitaciones

1. El sistema es una herramienta de análisis, no una política ambiental.
2. La reducción de emisiones se estima con un factor de emisión promedio; no sustituye una medición directa.
3. Los resultados dependen de la calidad de los parámetros capturados.
4. El alcance inicial es una sola organización y un solo tipo de consumo: electricidad.
5. La versión 1.0 no se integra con medidores ni con sistemas de supervisión.

## 7. Conclusión

El proyecto se alinea con el problema de cambio climático y contaminación en la medida en que ayuda a una organización industrial a estimar el beneficio ambiental de mejorar su mantenimiento. Su aporte más claro es hacer visible una relación que normalmente no se mide: la energía que se pierde cuando los equipos no reciben atención oportuna. Esa visibilidad es el primer paso para reducir el consumo y, con ello, las emisiones asociadas.

---

*Documento de alineación con los problemas de atención nacional del proyecto, WEC WCF (TLM).*
