# Inventario de componentes

## Propósito

Este documento cataloga las categorías de componentes, las convenciones de nombres y las definiciones de estado del sistema de diseño de GreenGrass. Une los fundamentos de diseño (tokens, espaciado, color) con los elementos de interfaz que se construyen a partir de ellos.

Esto no es una biblioteca de componentes: es un inventario de lo que hay que construir. Los detalles de implementación (las API de los componentes Svelte, las definiciones de props) llegan durante el desarrollo. Este documento garantiza que el sistema de diseño cubra, con un vocabulario de componentes consistente, todos los patrones identificados en el catálogo de patrones (pattern-catalog.md).

## Convenciones de nombres

### Nombres de componente

Los componentes usan PascalCase, con la categoría como prefijo:

```
Category/ComponentName
```

Ejemplos: `Button/Primary`, `Form/TextInput`, `Layout/Sidebar`, `Data/Table`.

### Nombres de variante

Las variantes usan sufijos descriptivos:

```
Button/Primary
Button/Secondary
Button/Ghost
Button/Danger
```

### Nombres de estado

Los estados siguen un vocabulario estándar:

| Estado | Descripción |
|-------|-------------|
| `default` | Estado normal en reposo |
| `hover` | El cursor está encima (solo en escritorio) |
| `focus` | Foco de teclado (con anillo de foco visible) |
| `active` | Mientras se presiona o se hace clic |
| `disabled` | No interactivo, atenuado |
| `loading` | Esperando una operación asíncrona |
| `error` | Fallo de validación o estado de error |
| `selected` | Seleccionado en este momento (en una lista, un interruptor, etc.) |
| `expanded` | El elemento plegable está desplegado |
| `collapsed` | El elemento plegable está plegado |
| `offline` | Funcionalidad no disponible por la conectividad |
| `empty` | No hay datos que mostrar |

---

## Categorías de componentes

### 1. Primitivas

Los bloques de construcción de más bajo nivel. Se usan dentro de otros componentes; rara vez se usan directamente en la disposición de una página.

| Componente | Descripción | Estados |
|-----------|-------------|--------|
| `Icon` | Dibuja los iconos de Lucide en los tamaños estándar. Maneja el reflejo en RTL de los iconos direccionales. | default |
| `Badge` | Rótulo pequeño para contadores, estados y etiquetas. | default, variantes: status (success/warning/error/info), count, tag, live (`.badge-live`: dos puntos en el color principal y la palabra, sin color de estado; 2026-12-20) |
| `Avatar` | Foto o iniciales de la persona o la organización. Circular. | default, tamaños: sm/md/lg/xl |
| `Divider` | Línea separadora horizontal o vertical. | default, with-label |
| `Spinner` | Indicador de carga. Respeta el movimiento reducido. | default |
| `Skeleton` | Marcador de posición para el contenido que se está cargando. | text, circle, rectangle |
| `Tooltip` | Texto contextual al pasar el cursor o al tocar. | default |
| `VisuallyHidden` | Texto solo para lectores de pantalla. | default |

### 2. Tipografía

Componentes de renderizado de texto, con HTML semántico y aplicación de tokens incorporados.

| Componente | Descripción | Variantes |
|-----------|-------------|----------|
| `Heading` | h1-h6 con el tamaño de token que corresponde. | nivel: 1-6 |
| `Text` | Texto de cuerpo con variantes de tamaño, peso y color. | tamaño: xs/sm/base/lg, peso: normal/medium/semibold |
| `Label` | Rótulos de los campos de formulario. Se asocia al campo con `for`. | default, required |
| `HelpText` | Texto explicativo debajo del campo. | default, error |
| `Link` | Texto de enlace con el color y el comportamiento de subrayado que corresponden. | default, external |
| `Code` | Código en línea o en bloque con fuente monoespaciada. | inline, block |
| `Timestamp` | Muestra el tiempo relativo ("hace 2 min"). Se actualiza automáticamente. | default |

### 3. Botones

Elementos interactivos que disparan acciones.

| Componente | Descripción | Estados |
|-----------|-------------|--------|
| `Button/Primary` | Llamada a la acción principal. Fondo relleno con el color principal. | default, hover, focus, active, disabled, loading |
| `Button/Secondary` | Acción secundaria. Estilo con contorno. | igual |
| `Button/Ghost` | Acción terciaria. Solo texto, sin fondo. | igual |
| `Button/Danger` | Acción destructiva. Estilo en rojo. Exige confirmación en las acciones críticas. | igual |
| `Button/Icon` | Botón de solo icono. Exige aria-label. | igual |
| `Button/Group` | Grupo horizontal de botones relacionados. | default |
| `Button/FloatingAction` | FAB de móvil para las acciones principales. | default, expanded (con subacciones) |
| `Button/FieldAction` | Botón de área táctil grande para el modo de campo. Altura mínima de 48px. | default, active, disabled |

### 4. Formularios

Componentes de entrada de datos.

| Componente | Descripción | Estados |
|-----------|-------------|--------|
| `Form/TextInput` | Campo de texto de una línea. | default, focus, error, disabled, with-icon, with-clear |
| `Form/TextArea` | Campo de texto de varias líneas. Crece automáticamente. | default, focus, error, disabled |
| `Form/Select` | Desplegable de selección única. | default, focus, error, disabled, open |
| `Form/MultiSelect` | Selección múltiple con chips. | igual |
| `Form/Checkbox` | Casilla booleana (marcada/desmarcada). | default, checked, indeterminate, disabled |
| `Form/Radio` | Selección única entre opciones. | default, selected, disabled |
| `Form/Toggle` | Interruptor de encendido y apagado. | default, on, disabled |
| `Form/DatePicker` | Selección de fecha (calendario emergente). | default, focus, error, range |
| `Form/TimePicker` | Selección de hora. | default, focus, error |
| `Form/NumberInput` | Campo numérico con incremento y decremento. | default, focus, error, disabled |
| `Form/CurrencyInput` | Campo con formato de moneda y símbolo. | default, focus, error |
| `Form/PhoneInput` | Número de teléfono con selector de código de país. | default, focus, error |
| `Form/FileUpload` | Selección de archivos con arrastrar y soltar. | default, dragging, uploading, complete, error |
| `Form/ColorPicker` | Selección de color (para personalizar la marca). | default, open |
| `Form/SearchInput` | Campo de texto con icono de búsqueda y botón para limpiar. | default, focus, loading, with-results |
| `Form/FieldGroup` | Agrupa campos de formulario relacionados bajo un rótulo. Plegable. | default, expanded, collapsed |

### 5. Maquetación

Componentes estructurales que organizan el contenido de la página.

| Componente | Descripción | Notas |
|-----------|-------------|-------|
| `Layout/Shell` | El marco de la aplicación de nivel superior (barra superior + barra lateral + contenido). | Barra lateral adaptable al rol. Ver navigation-model.md. Lo sustituye `Layout/AppFrame` en el marco de Core (2026-12-21); se conserva hasta que los consumidores cambien, y los wireframes del corpus todavía lo dibujan (`.app`, `.hdr`, `.sb`). |
| `Layout/FieldShell` | Marco del modo de campo (barra superior de campo + contenido de la tarea + acciones). | Pantalla completa exclusiva. |
| `Layout/PortalShell` | Marco del portal de simpatizantes (barra superior mínima + contenido). | Navegación simplificada. |
| `Layout/WizardShell` | Marco del asistente (encabezado de progreso + contenido del paso + navegación). | Reemplaza la barra lateral por los pasos. |
| `Layout/Page` | Envoltorio de página con título, ruta de navegación y área de acciones. | |
| `Layout/Section` | Sección de contenido con encabezado y separador opcionales. | |
| `Layout/Card` | Contenedor de contenido elevado. | elevation-1 (ninguna en la base de Onda Corta: a la tarjeta la delimita su borde), hover: elevation-2. Es un panel sobre el suelo, así que lleva esquinas de `--radius-2xl` (Pablo, 2026-12-22; `--radius-lg` hasta entonces). |
| `Layout/Grid` | Envoltorio de CSS grid con número de columnas adaptable. | 4/8/12 columnas |
| `Layout/Stack` | Pila vertical con separación consistente. | gap: de space-2 a space-8 |
| `Layout/Cluster` | Flex horizontal con ajuste de línea y separación consistente. | |
| `Layout/SplitView` | Disposición redimensionable de dos paneles (lista + detalle). | Solo en escritorio. Se construyó primero para los módulos de Estrategia del marco de la aplicación, como `.split-view` en `site-wf/assets/wf.css`; ver `/wf/shell/split-view`. Las filas son un título y, si hace falta, una nota de dos líneas como máximo; pueden ir bajo encabezados de grupo plegables, y la fila elegida lleva `aria-current`. Por debajo de 768 px se ve un panel a la vez, con un enlace de vuelta a la lista. REVISIT: esa primera versión divide el espacio de forma fija (lista 4/12, detalle 8/12), sin redimensionar. Es un panel sobre el suelo: esquinas de `--radius-2xl` desde el 2026-12-22. |
| `Layout/DetailPanel` | Panel de detalle que se despliega desde la derecha. | Se puede cerrar y redimensionar. |
| `Layout/ModuleHeader` | El encabezado de un módulo del marco de la aplicación: un título pequeño sobre el suelo, sin superficie y sin línea debajo (Pablo, 2026-12-22). Tres líneas como máximo: la sección del módulo y un chevrón, el nombre del módulo con sus distintivos, y su descripción de una oración (o la dirección de la herramienta, donde el marco la muestra). Las acciones del marco van al final. La página debajo no dibuja título ni ruta de navegación propios. | Sus líneas empiezan arriba y conserva el alto de las tres aunque el módulo no tenga descripción, para que el nombre y el contenido empiecen a la misma altura en todos los módulos. Se desplaza con el contenido del módulo. En el teléfono: sección, nombre y distintivos, acciones solo con icono. Hasta el 2026-12-22 era una barra con la superficie del panel y una línea debajo. `.module-head` y `.module-head-crumb` en `site-wf/assets/wf.css`; ver `/wf/shell/module-header`. |
| `Layout/ModuleToolbar` | Los controles propios de un módulo, en una fila bajo su encabezado: sus pestañas al principio, sus herramientas al final. | En el marco va sobre el suelo como el encabezado, sin superficie y sin margen lateral, para que las pestañas queden alineadas bajo el nombre del módulo; la línea bajo las pestañas se queda (2026-12-22). Un módulo sin controles propios no la dibuja. `.module-toolbar`. |
| `Layout/ModuleFooter` | La firma al pie de cada página del marco de la aplicación, después del contenido del módulo: «Hecho en el archipiélago de Puerto Rico 🇵🇷». Cada módulo la lleva, como lleva su encabezado, y también las páginas propias del marco y las de inicio de sesión. | La regla: una línea, literal y sin traducir en todos los idiomas, nunca fija a la ventana, nada dibujado debajo. Un módulo enmarcado dentro de otra página no la dibuja, porque el marco ya tiene una. La bandera es el emoji, así que un lector de pantalla la lee como «bandera: Puerto Rico». En el marco va sobre el suelo, sin línea encima (2026-12-22). `.module-foot` en `site-wf/assets/wf.css`; ver `/wf/shell/module-header`. |
| `Layout/BrandStrip` | La franja arriba de la barra lateral, en los colores del cliente: la redonda de Onda Corta (el botón que cambia de pack dentro del cliente), el logo de la organización, su nombre en dos líneas y el botón de contraer. Llegó con la base de Onda Corta (2026-12-20). | Lee `--brand-field`, `--brand-on-field`, `--brand-mark` y `--brand-logo`, que fija la piel del cliente. Mide lo mismo que la cabecera del módulo que tiene al lado y nunca menos de `--header-height`, así que sus bordes de abajo caen en la misma línea; en el teléfono, `--header-height`. La caja del logo mide 36 px: un SVG de una tinta dibujado como máscara en el color del nombre, sin recuadro (`.is-mark`, la dirección en `--brand-logo`). Sin logo propio, la franja dibuja el de Core: la marca de Onda Corta, el valor por defecto del token (`site-wf/assets/brand/onda-corta.svg`, 2026-12-22), sobre el rojo Demo cuando tampoco hay piel. Un logo a todo color, o una inicial, va en tinta neutra sobre un recuadro blanco, nunca en el color de la franja. La redonda se dibuja a 14 px; su botón ocupa todo el alto de la franja y se ensancha a `--touch-target-min` con un puntero grueso. `.brand-strip` en `site-wf/assets/wf.css`; ver `/wf/shell/brand-strip`. Sin el botón de contraer (paneles sueltos, 2026-12-21): la franja de la `Navigation/Sidebar` de una sola capa (`.sidebar-strip`, el logo dentro de un `.brand-link`) mide 71 px en los dos estados; al plegarse, la redonda y el nombre se desvanecen y el logo se desliza al centro del riel. Con un solo titular la redonda se dibuja y no es un control. Sustituye a la franja con el botón de contraer (2026-12-21), que se conserva hasta que los consumidores cambien. |
| `Layout/Panel` | El panel suelto: una superficie elevada con borde fino y esquinas de `--radius-2xl`, apoyada sobre el suelo a `--panel-gap` de todo. Llegó con los paneles sueltos de Core (2026-12-21). | Mide lo que su contenido, salvo que sea el panel de una herramienta que ocupa todo el alto. Sin sombra al lado de otro panel; `--elevation-3` cuando queda encima de uno (`.is-over`). `Layout/Card` es un panel del contenido de una página y comparte sus esquinas desde el 2026-12-22. `.loose-panel` en `site-wf/assets/wf.css`; ver `/wf/shell/desktop`. |
| `Layout/AppFrame` | El marco de Core: el suelo, la barra lateral como panel suelto, el módulo sobre el suelo sin panel propio (Pablo, 2026-12-22), y los tres números que los mueven (el plegado de la barra lateral, el panel de titulares, la cuenta; en el teléfono, la navegación). Llegó con los paneles sueltos de Core (2026-12-21). | Los estados son atributos de `.frame`: `data-sidebar`, `data-open`, `data-nav`. El módulo es una sola pieza que se desplaza desde el borde de arriba de la ventana hasta el de abajo, con su encabezado y su pie; su página no tiene margen interior y separa sus bloques `--panel-gap`. Al plegarse, el contenido del módulo se mueve con una transformación. De 768 a 1023 px la barra lateral abierta pasa por encima del módulo con el fondo de la superposición de hoy. Una herramienta que se compone a la altura toma lo que la ventana deja (`.is-fill`). Una segunda disposición para una herramienta hecha de paneles (`.is-panels`): el encabezado sobre el suelo, como en todas partes, y debajo los paneles de la herramienta, que se desplazan ellos y no el módulo. Hasta el 2026-12-22 el módulo era un panel suelto (`.frame-module-ground`, eliminado). Las duraciones son 0 con movimiento reducido; sin `@property` cada estado cambia de golpe. `.frame` en `site-wf/assets/wf.css`; ver `/wf/shell/desktop` y `/wf/shell/desktop-panels`. |
| `Layout/Cross` | El escenario del cruce: una primera vista, un panel suelto que cambia de lado y una segunda vista, uno al lado del otro en una sola tira. En el cruce la tira se desliza lo que mide la primera vista más el hueco, así que la primera vista sale por el borde `inline-start` mientras la segunda entra por el otro, y el panel termina donde estaba la primera vista. Se construyó primero para el Builder (`Onda-Corta/Greengrass` → `docs/plans/core-panels-v1.md`, decisiones 11, 13, 14, 20 y 22, 2026-12-21). | Un solo número, `--x` en `.cross`, con `--duration-panel` y `--easing-panel`. Empuja, nunca barre: solo recorta el canto del propio escenario. El panel mide lo que su contenido en cada instante, porque cada parte suya que cambia de alto es un `calc()` de `--x`; su cabecera y su pie llevan una capa de antes y otra de después cuyas opacidades suman 1. El escenario toma su alto de la página (una herramienta que ocupa el alto le da el alto disponible). Por debajo de 768 px las tres son pantallas que se empujan con el mismo reloj (`--v`), y antes del cruce el panel es una hoja que sube desde el pie del escenario (`--s`, `--duration-menu`); cruzar desde esa hoja hace su salida y el empuje a la vez, en `--duration-panel`. Se invierte con `dir="rtl"`. Sin `@property` los estados cambian de golpe. `.cross` en `site-wf/assets/wf.css`; ver `/wf/shell/cross` y `/wf/shell/motion`. |

### 6. Navegación

Componentes que ayudan a moverse por la aplicación.

| Componente | Descripción | Notas |
|-----------|-------------|-------|
| `Nav/Sidebar` | Barra lateral de escritorio con secciones adaptables al rol. | Plegable, con elementos agrupados. La sustituye `Navigation/Sidebar` (2026-12-21); se conserva hasta que los consumidores cambien (`.sb`, `.rail-item`, `.flyout`). |
| `Nav/SidebarItem` | Elemento de navegación individual de la barra lateral. | default, active, with-badge, disabled (sin conexión) |
| `Nav/SidebarSection` | Encabezado de grupo plegable en la barra lateral. | expanded, collapsed |
| `Nav/BottomTabBar` | Navegación inferior de móvil. Pestañas adaptables al rol. | En el marco de Core se dibuja dentro de `Navigation/TabBar`, como panel suelto (2026-12-21). |
| `Nav/BottomTab` | Pestaña individual de la barra inferior. | default, active, with-badge |
| `Nav/Breadcrumb` | Ruta de navegación para las jerarquías profundas. | |
| `Nav/Pagination` | Navegación por páginas en las listas. | |
| `Nav/StepIndicator` | Indicador de pasos de un asistente o un proceso. | pending, active, complete, error |
| `Nav/StepTrack` | Dónde está una persona en un recorrido guiado largo, qué está hecho, qué espera y cuánto queda: una barra por capítulo y un círculo por cada paso del capítulo actual, con un botón rotulado para salir. Llegó con la bienvenida de Brand DNA (2026-12-26). | hecho, por confirmar, para después, sin tocar, actual: cada uno tiene su propia marca (lleno; un aro con un punto; un aro con una raya; un aro vacío; 4 px más grande, subrayado y en el color primario), nunca solo el color. No es `Nav/StepIndicator`: los puntos de 32 px de aquel llevan una etiqueta cada uno y no pueden con 75 pasos, así que se queda como está para los procesos cortos. La fila de arriba lleva el paso («Paso 22 de 75»), el lugar dentro del capítulo, los cuatro conteos, una nota cuando la cuenta va a crecer, y «Salir», siempre con su palabra y siempre al final de la fila. Los círculos no son controles: el mapa es una sola imagen con una sola oración para un lector de pantalla. Responde a su propio ancho con una consulta de contenedor, y nada en él se mueve. La forma es la misma a cualquier ancho; si el recorrido se estrecha, los demás capítulos pierden primero su cuenta y después su nombre. Las marcas de los demás capítulos no se dibujan, así que el flujo necesita una lista de sus pasos que enseñe el estado de cada uno. Su barra de acciones es `.wz-foot` con `.step-foot`: «Anterior» al principio, saltar y confirmar al final, pegada al pie de lo que se desplaza. `.step-track` en `site-wf/assets/wf.css`; ver `/wf/shell/step-track`. |
| `Nav/Tabs` | Barra horizontal de pestañas para las secciones de contenido. | |
| `Nav/Tab` | Pestaña individual. | default, active, disabled |
| `Navigation/Sidebar` | La barra lateral de Core como un solo panel suelto que se estrecha de 272 a 64 px: la franja de marca, las secciones y `Navigation/SidebarFoot`. Llegó con los paneles sueltos de Core (2026-12-21). | La mueve un solo número (`--sidebar-fold`: 0 abierta, 1 riel), y su ancho, el de las filas, el alto de los encabezados de sección y el del pie son cada uno un `calc()` de ese número, así que el alto del panel lo sigue solo. El riel es el mismo marcado en el otro extremo: cada icono se queda donde está y las etiquetas se desvanecen, en `--duration-panel`. El riel muestra los 15 iconos de módulo con reglas entre secciones; cada uno dice su nombre en un globo de ayuda (`.tooltip`) al pasar el puntero y al recibir el foco, y en una pantalla baja el riel se desplaza. Las secciones se pliegan en `--duration-fold`: cada fila sube al lugar de la primera y se desvanece. `.sidebar` en `site-wf/assets/wf.css`; ver `/wf/shell/desktop` y `/wf/shell/desktop-collapsed`. |
| `Navigation/SidebarFoot` | El pie de la barra lateral: el botón de la cuenta, el de contraer a su lado y las filas de la cuenta, que se despliegan encima del botón. Llegó con los paneles sueltos de Core (2026-12-21). | La cuenta no tiene panel: sus filas salen del botón en `--duration-menu`, el pie crece lo que miden y la navegación cede ese mismo alto. El botón corta el nombre hacia los 18 caracteres; el nombre completo es la primera fila, un título y no un control, y el globo de ayuda del botón. En el riel, el botón de contraer se desliza debajo del avatar. `.sidebar-foot`. |
| `Navigation/PrincipalPanel` | Los grupos del selector de titulares (organización, candidaturas, comités, marcas) en un panel suelto que entra desde el borde `inline-start`. Llegó con los paneles sueltos de Core (2026-12-21). | Lo abre la redonda, o el logo en el riel. Desplaza la barra lateral y el módulo hacia el final de la línea lo que mide él, en `--duration-menu`. Con un solo titular no hay panel: la redonda se dibuja y no es un control. `.principals` en `site-wf/assets/wf.css`; ver `/wf/shell/desktop?open=principal`. |
| `Navigation/TabBar` | En el teléfono, la barra de pestañas como panel suelto al pie de la pantalla: cuatro módulos y «Más». Llegó con los paneles sueltos de Core (2026-12-21). | A `--panel-gap` de los bordes y del módulo. «Más» trae la navegación desde el borde `inline-start` como panel suelto y desplaza el módulo hacia el final de la línea, dejando a la vista una tira de él; la barra de pestañas se queda, con «Más» marcado. `.tabbar-panel` alrededor de `.tabbar`; ver `/wf/shell/mobile-more` y `/wf/shell/mobile-tabs`. |

### 7. Presentación de datos

Componentes para presentar datos.

| Componente | Descripción | Estados |
|-----------|-------------|--------|
| `Data/Table` | Tabla de datos completa, con ordenamiento, selección y acciones. | default, loading, empty, error |
| `Data/TableRow` | Fila de tabla. | default, selected, hover, expanded (fila de detalle) |
| `Data/List` | Lista vertical de elementos (alternativa a la tabla, apta para móvil). | default, loading, empty |
| `Data/ListItem` | Elemento de lista individual. Se puede tocar. | default, selected, with-actions |
| `Data/CardGrid` | Cuadrícula de tarjetas (widgets del panel, resultados de búsqueda). | default, loading, empty |
| `Data/MetricCard` | Muestra un solo KPI (valor + rótulo + tendencia). | default, loading, positive-trend, negative-trend |
| `Data/Thermometer` | Barra de progreso hacia una meta. | default, with-label, complete |
| `Data/Chart` | Envoltorio de los componentes de gráfica (líneas, barras, pastel). | default, loading, empty, error |
| `Data/Timeline` | Lista cronológica de eventos (flujos de actividad). | default, loading |
| `Data/TimelineItem` | Entrada individual de la línea de tiempo. | default |
| `Data/EmptyState` | Marcador de posición sin datos, con mensaje y llamada a la acción. | contenido según el contexto |
| `Data/KeyValue` | Par rótulo-valor para las vistas de detalle. | default, inline, stacked |

### 8. Retroalimentación

Componentes que comunican el estado del sistema y la respuesta a lo que hace la persona.

| Componente | Descripción | Notas |
|-----------|-------------|-------|
| `Feedback/Toast` | Notificación pasajera, abajo (escritorio) o arriba (móvil). | success, error, warning, info |
| `Feedback/Alert` | Banner de alerta persistente, en línea. | success, error, warning, info, dismissable |
| `Feedback/ProgressBar` | Progreso determinado o indeterminado. | default, indeterminate |
| `Feedback/SyncIndicator` | Muestra el estado de conectividad y sincronización. | connected, stale, syncing, offline, error |
| `Feedback/FieldSyncIndicator` | Indicador de sincronización ampliado para el modo de campo. | los mismos estados, más grandes |
| `Feedback/OfflineBadge` | Distintivo pequeño que indica que una funcionalidad no está disponible sin conexión. | default |
| `Feedback/FreshnessIndicator` | Muestra la antigüedad de los datos ("Última actualización: hace 2 horas"). | current, stale, warning |

### 9. Superposiciones

Componentes que aparecen sobre la capa de contenido principal.

| Componente | Descripción | Notas |
|-----------|-------------|-------|
| `Overlay/Modal` | Diálogo centrado. Atrapa el foco. | tamaños: sm/md/lg |
| `Overlay/Drawer` | Panel lateral que entra desde un borde. | dirección: left/right, tamaños: sm/md/lg |
| `Overlay/BottomSheet` | Hoja inferior de móvil (sube desde abajo). | tamaños: half/full |
| `Overlay/Dropdown` | Se posiciona debajo del elemento que lo dispara. | opción with-search |
| `Overlay/Popover` | Se posiciona junto al disparador, con flecha. | |
| `Overlay/ConfirmDialog` | Modal con confirmar y cancelar para las acciones destructivas. | default, danger |
| `Overlay/NotificationDrawer` | Bandeja de notificaciones que se despliega. | |
| `Overlay/CommandPalette` | Superposición para buscarlo todo (Cmd+K). | |
| `Overlay/PanelSheet` | Una hoja que sube desde el pie de un panel suelto, dentro del panel, sobre sus filas: «Añadir piezas» en el Builder. | Un solo número, `--sh` en el panel (`.panel-sheet-host[data-panel-sheet="open"]`), con `--duration-menu` y `--easing-panel`. La hoja sube desde debajo del pie; solo la recorta el canto del panel, y el fondo de la superposición, dentro del panel, cubre lo que deja a la vista. Un panel corto crece de forma continua hasta el alto de la hoja, que la página mide una vez en `--panel-sheet-h`. `.panel-sheet` en `site-wf/assets/wf.css`; ver `/wf/shell/cross`. |

### 10. Mensajería

Componentes propios del sistema de mensajería.

| Componente | Descripción | Notas |
|-----------|-------------|-------|
| `Messaging/ConversationList` | Lista de conversaciones con vista previa. | default, filtered |
| `Messaging/ConversationItem` | Una conversación de la lista. | default, unread, selected, muted |
| `Messaging/MessageBubble` | Mensaje individual dentro de un hilo. | sent, received, system |
| `Messaging/MessageComposer` | Campo de texto con botón de enviar y adjuntos. | default, with-attachments |
| `Messaging/ThreadIndicator` | Indicador en línea de que un mensaje tiene hilo. | default, with-count |
| `Messaging/EncryptionBadge` | Indicador del estado del cifrado de extremo a extremo (E2E). | encrypted, unencrypted |
| `Messaging/VoiceMessage` | Reproductor de mensajes de voz (solo en contextos de campo). | default, playing |

### 11. Modo de campo

Componentes propios de la interfaz del modo de campo.

| Componente | Descripción | Notas |
|-----------|-------------|-------|
| `Field/ShiftHeader` | Barra superior del modo de campo (sincronización, cronómetro, indicador de grabación). | |
| `Field/TaskNav` | Navegación anterior/siguiente con contador de posición. | |
| `Field/DoorCard` | Ficha con la información del votante para el trabajo de campo. | default, visited, skipped |
| `Field/ResponseForm` | Captura de respuestas guiada por el guion. | single-select, multi-select, text |
| `Field/ResponseOption` | Botón grande para tocar, con las opciones de respuesta. | default, selected |
| `Field/MapView` | Mapa que funciona sin conexión para visualizar la lista de recorrido. | |
| `Field/WalkListItem` | Elemento de la lista de recorrido. | pending, complete, skipped, not-home |
| `Field/PanicButton` | Botón de bloqueo y pánico. Siempre accesible. | default |
| `Field/ShiftTimer` | Muestra el tiempo transcurrido del turno. | running, paused |
| `Field/EndShiftButton` | Acción de terminar el turno, con confirmación. | default |

### 12. Panel

Componentes para los widgets y las métricas del panel.

| Componente | Descripción | Notas |
|-----------|-------------|-------|
| `Dashboard/WidgetGrid` | Contenedor de cuadrícula adaptable para los widgets del panel. | |
| `Dashboard/Widget` | Envoltorio base del widget (título, contenido, área de acciones). | default, loading, error, empty |
| `Dashboard/AlertWidget` | Widget con los elementos que necesitan atención. | with-count, priority-sorted |
| `Dashboard/ActivityFeed` | Widget con el flujo de actividad reciente. | |
| `Dashboard/GoalProgress` | Widget termómetro de metas de recaudación o de campo. | |
| `Dashboard/MapWidget` | Widget con un mapa incrustado. | |
| `Dashboard/ElectionDayBanner` | Banner persistente de "Día de elecciones activo". | active, countdown |

### 13. Especializados

Componentes para funcionalidades concretas con patrones de interacción propios.

| Componente | Descripción | Notas |
|-----------|-------------|-------|
| `Special/CheckInTool` | Interfaz rápida de registro de entrada con búsqueda y QR. | |
| `Special/CheckInItem` | Elemento individual de la lista de registro de entrada. | pending, checked-in, absent |
| `Special/ApprovalCard` | Elemento de la cola de aprobaciones con vista previa y acciones. | pending, approved, rejected |
| `Special/ComparisonView` | Comparación de registros lado a lado (deduplicación). | |
| `Special/MergeControl` | Decisión de fusión campo por campo (quedarse con la izquierda, la derecha o ambas). | |
| `Special/PipelineColumn` | Columna kanban en las vistas de flujo de etapas. | |
| `Special/PipelineCard` | Tarjeta arrastrable en las vistas de flujo de etapas. | |
| `Special/ImportMapper` | Interfaz de correspondencia de columnas para la importación de datos. | |
| `Special/FilterBar` | Muestra los filtros activos con chips y una acción para limpiarlos. | |
| `Special/FilterPanel` | Configuración de filtros a pantalla completa (móvil). | |
| `Special/SavedFilterSelector` | Desplegable para elegir filtros guardados. | |
| `Special/RideRequestCard` | Muestra una solicitud de transporte de GOTV (Get Out The Vote — movilización del voto). | pending, assigned, complete |
| `Special/IssueReportForm` | Reporte de problemas del observador electoral (funciona sin conexión). | |

---

## Patrones de composición de componentes

### Componentes compuestos

Algunos patrones de interfaz se componen de varios componentes que trabajan juntos:

| Patrón | Componentes |
|---------|------------|
| **Vista de lista** | `Layout/Page` + `Special/FilterBar` + `Data/Table` (escritorio) o `Data/List` (móvil) + `Nav/Pagination` + `Data/EmptyState` |
| **Vista de detalle** | `Layout/Page` + `Layout/Card` + `Data/KeyValue` + `Nav/Tabs` + `Data/Timeline` |
| **Página de formulario** | `Layout/Page` + `Form/FieldGroup` (varios) + `Button/Primary` + `Button/Secondary` |
| **Panel** | `Layout/Page` + `Dashboard/WidgetGrid` + `Dashboard/Widget` (varios) |
| **Vista dividida** | `Layout/SplitView` + `Data/List` (izquierda) + `Layout/DetailPanel` (derecha) |
| **Asistente** | `Layout/WizardShell` + `Nav/StepIndicator` + contenido propio de cada paso + `Button/Primary` + `Button/Secondary` |

### Patrón de slots

Los componentes que aceptan contenido hijo usan un patrón de slots:

```
Layout/Card
  └── [slot: default] → cualquier contenido
  └── [slot: header] → título + acciones
  └── [slot: footer] → contenido del pie
```

Esa capacidad de composición significa menos componentes especializados y una reutilización más flexible.

---

## Resumen del conteo de componentes

| Categoría | Cantidad | Notas |
|----------|-------|-------|
| Primitivas | 8 | Elementos fundacionales |
| Tipografía | 7 | Renderizado de texto |
| Botones | 8 | Disparadores interactivos |
| Formularios | 16 | Entrada de datos |
| Maquetación | 19 | Estructura |
| Navegación | 15 | Movimiento |
| Presentación de datos | 12 | Presentación de datos |
| Retroalimentación | 7 | Comunicación de estado |
| Superposiciones | 9 | Elementos en capas |
| Mensajería | 7 | Propios del chat |
| Modo de campo | 10 | Propios del campo |
| Panel | 7 | Propios del panel |
| Especializados | 13 | Propios de una funcionalidad |
| **Total** | **~138** | |

Unos **138 componentes** componen el sistema de diseño completo. Es un sistema moderadamente grande, comparable con sistemas de diseño maduros como Carbon (IBM) o Polaris (Shopify), lo que refleja la amplitud de la plataforma.

---

## Preguntas abiertas

1. **Documentación de los componentes.** ¿Debería cada componente tener su propia página de documentación (como las historias de Storybook) desde el primer día, o se documenta a medida que se construyen? Empezar por Storybook garantiza que los componentes queden bien probados de forma aislada, pero añade sobrecarga al desarrollo.

2. **Componentes de animación.** ¿Debería el sistema de diseño incluir componentes envoltorio de transición (FadeIn, SlideUp) o manejar todo el movimiento con clases de CSS? Las transiciones basadas en componentes son más explícitas, pero suman al conteo de componentes.

3. **Biblioteca de gráficas.** ¿Qué biblioteca de gráficas debería envolver el componente `Data/Chart`? Las opciones incluyen Chart.js (liviana, basada en canvas), D3 (potente, basada en SVG, más pesada) o una opción nativa de Svelte como LayerCake. La elección afecta el tamaño del paquete y la profundidad de la personalización.

<!-- REVISIT: Las API de los componentes (definiciones de props, firmas de eventos, contratos de slots) quedan aplazadas a la implementación. Este inventario define *qué* existe; la implementación define *cómo* funciona cada componente. -->
