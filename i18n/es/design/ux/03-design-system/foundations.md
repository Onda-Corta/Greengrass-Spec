# Fundamentos del sistema de diseño

## Propósito

Este documento define las primitivas visuales y espaciales del sistema de diseño de GreenGrass: espaciado, color, tipografía, cuadrícula, elevación, iconografía y movimiento. De estos fundamentos salen todos los componentes y todas las pantallas de la plataforma.

Desde el 2026-12-20 los fundamentos llevan un solo aspecto, la base de Onda Corta: neutros fríos (cálidos hasta el 2026-12-27), la familia tipográfica Red Hat, esquinas más duras y tarjetas planas. Es la misma para todos los clientes. Cada cliente la pinta con sus colores mediante una *piel*, que fija el color principal, la franja de marca arriba de la barra lateral y nada más. Los fundamentos definen las *reglas* y la base; la piel define los colores del cliente. En `theming-strategy.md` está cómo funcionan las pieles. Las decisiones detrás de la base (Pablo, 2026-12-20; los neutros, 2026-12-27) están en el plan de la plataforma, `Onda-Corta/Greengrass` → `docs/plans/onda-corta-skin-v1.md`.

## Tokens de diseño

Todos los valores fundamentales se expresan como tokens de diseño: valores con nombre, reutilizables, que cada tema puede sobrescribir. Los tokens se implementan como propiedades personalizadas de CSS (variables) y se referencian por nombre, nunca con el valor crudo.

```css
/* Nunca así: */
padding: 16px;
color: #2563eb;

/* Siempre así: */
padding: var(--space-4);
color: var(--color-primary);
```

Esa indirección es lo que permite aplicar temas por organización sin tocar el código de los componentes.

### Añadir un token

Cuando un diseño necesita un valor que los tokens no expresan, el token se añade aquí, en la fuente, y nunca como valor crudo en un componente, en la hoja de estilos de un módulo o en una copia del sistema de diseño (Pablo, 2026-12-19). Primero se mira la escala: un token nuevo es para un valor que ningún paso existente alcanza. Se nombra en la escala, como el paso siguiente de su familia y en la unidad de la familia (`--radius-2xl` después de `--radius-xl`), o como token de rol (`--brand-field`) cuando el valor tiene un solo oficio. Se añade a `site-wf/assets/tokens.css` con sus valores de modo oscuro, alto contraste y movimiento reducido donde la familia los tiene, se muestra en una muestra de `site-wf` y se añade su línea a la tabla de la familia en este documento. Un componente lo lee solo después de que la plataforma vuelva a copiar el sistema de diseño. La piel de un cliente no puede añadir tokens.

---

## Espaciado

### Escala

Una unidad base de 8px con una escala geométrica. Todo valor espacial del sistema —relleno, margen, separación, tamaño de los componentes— usa esta escala.

| Token | Valor | Uso |
|-------|-------|-----|
| `--space-0` | 0px | Reinicio, estados plegados |
| `--space-px` | 1px | Bordes, separadores |
| `--space-0.5` | 2px | Espaciado en línea ajustado |
| `--space-1` | 4px | Relleno de iconos, espaciado de distintivos |
| `--space-2` | 8px | Relleno interno compacto, separaciones pequeñas |
| `--space-3` | 12px | Separación en línea por defecto, relleno de elementos de lista |
| `--space-4` | 16px | Relleno estándar de componentes, relleno de tarjetas |
| `--space-5` | 20px | Relleno holgado de secciones |
| `--space-6` | 24px | Separación entre secciones, espaciado entre campos de formulario |
| `--space-8` | 32px | Separaciones grandes entre secciones |
| `--space-10` | 40px | Espaciado entre secciones de página |
| `--space-12` | 48px | Separaciones mayores de maquetación |
| `--space-16` | 64px | Márgenes de página (escritorio) |
| `--space-20` | 80px | Espaciado amplio de maquetación |
| `--space-24` | 96px | Referencia de altura máxima de componente |

### Pautas de uso

- **Relleno interno de los componentes:** `--space-3` (compacto) o `--space-4` (estándar)
- **Espacio entre campos de formulario:** `--space-6`
- **Espacio entre secciones:** `--space-8` o `--space-10`
- **Relleno de tarjetas:** `--space-4` (móvil) o `--space-6` (escritorio)
- **Margen de página (móvil):** `--space-4`
- **Margen de página (escritorio):** de `--space-8` a `--space-16`

### Áreas táctiles

Tamaño mínimo del área táctil en móvil: **44x44px** (WCAG 2.1 AA). Es un piso duro: ningún elemento interactivo puede ser más pequeño.

En el modo de campo, las áreas táctiles suben a **48x48px** como mínimo. El modo de campo está pensado para usarse con una mano en condiciones difíciles: las áreas más grandes reducen los errores.

---

## Color

### Arquitectura de color

El sistema de color tiene tres capas:

1. **Paleta primitiva:** valores de color crudos (códigos hex). No se usan directamente en los componentes. Los neutros son tokens propios (abajo); los colores de estado y de las gráficas se escriben en hex en los tokens semánticos.
2. **Tokens semánticos:** colores con nombre que describen su *propósito*, no su *matiz*. Son los que referencian los componentes.
3. **Pieles:** los colores de un cliente, que fijan los tokens del principal y los de marca para el modo claro y el oscuro (`theming-strategy.md`).

### Neutros

Doce pasos, del blanco a un casi negro. Los leen las superficies, el texto, los bordes, los estados deshabilitados y la información. Desde el 2026-12-27 son fríos (Pablo: lejos del beige y de los oscuros cálidos; fueron cálidos desde el 2026-12-20). Los pasos 50 a 600 son un gris azulado, acero, con la luminosidad que tenían los pasos cálidos; los pasos 700 a 950 son gris puro, y más hondos que el carbón cálido. El modo claro lleva tinte, entonces, y las superficies del modo oscuro no, mientras que el texto del modo oscuro (los pasos 100, 300 y 500) conserva el tinte acero. El modo oscuro nunca es negro puro: su superficie más oscura es `#080808`.

| Token | Valor | Lo leen |
|-------|-------|---------|
| `--neutral-0` | `#FFFFFF` | Superficie, superficie elevada (claro); texto inverso (claro) |
| `--neutral-50` | `#F4F5F7` | Superficie hundida (claro) |
| `--neutral-100` | `#EAEDEF` | Fondos deshabilitados e informativos (claro); texto (oscuro) |
| `--neutral-200` | `#DCE0E4` | Bordes (claro) |
| `--neutral-300` | `#B7BEC6` | Texto secundario e información (oscuro) |
| `--neutral-400` | `#949EA8` | — (el matiz del que salen los contornos de los controles en claro) |
| `--neutral-500` | `#7E8A96` | Texto deshabilitado, el punto de sincronización sin conexión; texto terciario (oscuro) |
| `--neutral-600` | `#596470` | Texto secundario e información (claro) |
| `--neutral-700` | `#2B2B2B` | Bordes (oscuro) |
| `--neutral-800` | `#191919` | Superficie elevada, fondos deshabilitados e informativos (oscuro) |
| `--neutral-900` | `#101010` | Superficie (oscuro) |
| `--neutral-950` | `#080808` | Texto (claro); superficie hundida y texto inverso (oscuro) |

Tres roles quedan fuera de la escala porque ningún paso cumple WCAG AA para ellos sobre toda superficie: el texto terciario en claro (`#66727E`), los contornos de los controles en claro (`#848F9B`) y los contornos de los controles en oscuro (`#656565`). Cada uno de los claros es el matiz de su paso más cercano, oscurecido lo justo para cumplir; el contorno oscuro es un gris puro, como las superficies oscuras (Accesibilidad del color, abajo). El texto terciario en oscuro estuvo fuera de la escala hasta el 2026-12-27; sobre las superficies más hondas, `--neutral-500` cumple tal cual.

### Tokens de color semánticos

| Token | Propósito | Valor predeterminado | Notas |
|-------|---------|--------------|-------|
| **Superficie** | | | |
| `--color-surface` | Fondo de la página o la aplicación | `#FFFFFF` (`--neutral-0`) | |
| `--color-surface-raised` | Tarjetas, paneles, modales | `#FFFFFF` (`--neutral-0`) | Se diferencia por su borde (`--elevation-1` es ninguna desde el 2026-12-20) |
| `--color-surface-sunken` | Áreas hundidas, fondos de campos | `#F4F5F7` (`--neutral-50`) | Era `#f8fafc` hasta el 2026-12-20, luego cálido hasta el 2026-12-27 |
| `--color-surface-overlay` | Fondos de superposición de modales y paneles laterales | `rgba(0,0,0,0.5)` | |
| **Texto** | | | |
| `--color-text` | Texto principal | `#080808` (`--neutral-950`) | Era `#0f172a` hasta el 2026-12-20 |
| `--color-text-secondary` | Texto secundario o de ayuda | `#596470` (`--neutral-600`) | Era `#475569` hasta el 2026-12-20 |
| `--color-text-tertiary` | Texto de ejemplo, texto deshabilitado | `#66727E` | Era `#94a3b8` hasta el 2026-12-19 (2.56:1), luego `#64748b`, luego cálido; desde el 2026-12-27 frío, 4.51:1 o más sobre toda superficie |
| `--color-text-inverse` | Texto sobre fondos oscuros | `#FFFFFF` (`--neutral-0`) | |
| `--color-text-link` | Enlaces | `--color-primary` | |
| **Principal** | | | |
| `--color-primary` | Acciones principales, estados activos | `#C81E28` | Lo fija la piel del cliente. El predeterminado es el Rojo Demo de la piel Demo (era `#2563eb` hasta el 2026-12-20) |
| `--color-primary-hover` | Estado del principal al pasar el cursor | `#9A0B18` | Piel |
| `--color-primary-active` | Estado del principal al presionarlo; el texto del elemento de navegación actual (claro) | `#6D020C` | Piel |
| `--color-primary-subtle` | Fondos del principal, distintivos, el relleno del elemento de navegación actual | `#FFF4F3` | Piel |
| `--color-on-primary` | Texto sobre el principal | `#FFFFFF` | Piel; la piel debe sostener 4.5:1 sobre el principal, su estado al pasar el cursor y al presionarlo |
| **Franja de marca** | | | |
| `--brand-field` | El fondo de la franja de marca (`Layout/BrandStrip`) | `#C81E28` | Nuevo el 2026-12-20. Piel (`field`) |
| `--brand-on-field` | El nombre de la organización y su logo de una tinta sobre la franja | `#FFFFFF` | Nuevo el 2026-12-20. Piel (`on-field`); 4.5:1 sobre el fondo |
| `--brand-mark` | La redonda de Onda Corta sobre la franja | `#FFFFFF` | Nuevo el 2026-12-20. Piel (`mark`); 3:1 sobre el fondo |
| **Estado** | | | |
| `--color-success` | Estados de éxito, confirmaciones | `#15803d` | Era `#16a34a` hasta el 2026-12-19 (3.3:1); ahora 4.5:1 o más como texto |
| `--color-success-subtle` | Fondos de éxito | `#f0fdf4` | |
| `--color-warning` | Advertencias, requiere atención | `#b45309` | Era `#d97706` hasta el 2026-12-19 (3.2:1); ahora 4.5:1 o más como texto |
| `--color-warning-subtle` | Fondos de advertencia | `#fffbeb` | |
| `--color-error` | Errores, acciones destructivas | `#d42525` | Era `#dc2626` hasta el 2026-12-19 (4.4:1 sobre su fondo suave) |
| `--color-error-subtle` | Fondos de error | `#fef2f2` | |
| `--color-info` | Informativo | `#596470` (`--neutral-600`) | Neutro desde el 2026-12-20, porque el azul es el color de un partido (era `#2563eb`) |
| `--color-info-subtle` | Fondos informativos | `#EAEDEF` (`--neutral-100`) | Era `#eff6ff` hasta el 2026-12-20 |
| **Interactivo** | | | |
| `--color-border` | Bordes por defecto | `#DCE0E4` (`--neutral-200`) | Era `#e2e8f0` hasta el 2026-12-20 |
| `--color-border-strong` | Bordes enfatizados | `#848F9B` | Era `#cbd5e1` hasta el 2026-12-19 (1.5:1), luego `#8391a6`, luego cálido; desde el 2026-12-27 frío, 3.02:1 o más sobre toda superficie |
| `--color-border-focus` | Anillos de foco | `--color-primary` | |
| `--color-input-border` | Bordes de los campos de formulario | `#848F9B` | Era `#cbd5e1` hasta el 2026-12-19 (1.5:1), luego `#8391a6`, luego cálido; desde el 2026-12-27 frío, 3.02:1 o más sobre toda superficie |
| `--color-disabled` | Fondos deshabilitados | `#EAEDEF` (`--neutral-100`) | |
| `--color-disabled-text` | Texto deshabilitado | `#7E8A96` (`--neutral-500`) | Los controles deshabilitados están exentos de WCAG 1.4.3 |
| `--color-skeleton` | Esqueletos de carga (`.skel`) | `#EAEDEF` (`--neutral-100`) | Nuevo el 2026-12-21. Hasta entonces `.skel` leía `--color-disabled`, que en modo oscuro es el color mismo de la superficie elevada, así que las barras desaparecían sobre una tarjeta o un panel. En oscuro, `#3C3C3C`: 1.59:1 sobre la superficie elevada, 1.72:1 sobre la superficie. Es una forma que guarda un lugar, no un control, así que no tiene meta de 3:1 |
| **Sincronización y conectividad** | | | |
| `--color-sync-connected` | En línea o sincronizado | `#16a34a` | Punto verde |
| `--color-sync-stale` | Conectado pero desactualizado | `#d97706` | Ámbar |
| `--color-sync-offline` | Sin conexión | `#7E8A96` (`--neutral-500`) | Gris |
| `--color-sync-error` | Error de sincronización | `#dc2626` | Rojo |
| **Visualización de datos** | | | |
| De `--color-chart-1` a `--color-chart-8` | Series de gráficas | Paleta secuencial | Se distinguen en simulaciones de daltonismo |

### Accesibilidad del color

- **Contraste del texto:** todo el texto cumple el mínimo de WCAG 2.1 AA: 4.5:1 en texto normal, 3:1 en texto grande (18px+ o 14px+ en negrita).
- **Contraste de los componentes de interfaz:** los elementos interactivos (botones, campos, iconos) cumplen 3:1 frente a los colores adyacentes.
- **Nada codificado solo con color:** toda información que transmite el color se transmite además con texto, icono o patrón. Un distintivo rojo dice además "Error". Un punto verde dice además "Conectado" (o lo dice su globo de ayuda).
- **Seguridad para el daltonismo:** la paleta de visualización de datos se prueba contra simulaciones de deuteranopía, protanopía y tritanopía. Los colores de estado (éxito, advertencia, error) se diferencian por matiz y luminancia, no solo por matiz.
- **Modo oscuro:** todos los tokens tienen equivalente en modo oscuro. Ver `theming-strategy.md`.
- **Comprobado con un script:** cada token de texto y de contorno se mide contra las tres superficies en ambos modos (luminancia relativa de WCAG 2.x) cada vez que cambia su valor. El 2026-12-27, con los neutros fríos, los pares más justos fueron el texto terciario en claro sobre la superficie hundida (4.51:1), los contornos de los controles en claro sobre la superficie hundida (3.02:1) y los contornos de los controles en oscuro sobre la superficie elevada (3.02:1).

### Modo de alto contraste

Para quienes necesitan el máximo contraste (ajuste en las preferencias de accesibilidad):
- Todos los bordes pasan a `2px solid` en vez de `1px solid`
- Los colores de texto se reducen a dos valores: texto principal (`#000000`) y texto secundario (`#333333`)
- Los colores de fondo se reducen a `#ffffff` y `#f5f5f5`
- Los anillos de foco pasan a `3px solid` con desplazamiento
- Todos los colores de fondo sutiles se vuelven más marcados

---

## Tipografía

### Pila de fuentes

```css
--font-sans: 'Red Hat Text', system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto,
             'Helvetica Neue', Arial, 'Noto Sans', sans-serif,
             'Apple Color Emoji', 'Segoe UI Emoji', 'Noto Color Emoji';
--font-display: 'Red Hat Display', var(--font-sans);
--font-mono: 'Red Hat Mono', ui-monospace, 'Cascadia Code', 'Source Code Pro', Menlo, Consolas,
             'DejaVu Sans Mono', monospace;
```

**La familia Red Hat (Pablo, 2026-12-20).** Red Hat Text compone la interfaz, Red Hat Display los encabezados (está dibujada para 20 px o más; `wf.css` se la da a los encabezados de página, de módulo y de widget, a las métricas y de `.t-xl` en adelante, con un espaciado de −0.02em) y Red Hat Mono el código y las direcciones. Los archivos son las fuentes variables tal como las publica Red Hat, sin modificar, alojadas junto a `tokens.css` en `site-wf/assets/fonts/` con su licencia (SIL Open Font License 1.1, con el nombre reservado "Red Hat"). Recortarlas las haría más livianas, pero modificaría archivos cuyo nombre está reservado, así que van completas. Ninguna solicitud de fuente sale del origen. Los tres archivos rectos pesan unos 108 KB entre todos; las cursivas se cargan solo donde se dibuja texto en cursiva. `font-display: swap` muestra la fuente del sistema hasta que llegan.

La pila del sistema queda detrás. Red Hat cubre el latino, así que el texto en tailandés, devanagari o árabe sigue cayendo en las fuentes del sistema, como explican los párrafos de abajo.

REVISIT: la ADR-011 (§ System font stack, no custom fonts) y los párrafos de abajo siguen dando las razones para no cargar ninguna fuente web. La base sustituye esa decisión en el sistema de diseño; la ADR-011 no cambia.

*Se conserva para que el cambio de criterio quede a la vista:*

**Por qué fuentes del sistema:** cero carga de fuentes. Ninguna solicitud de red, nada de FOIT/FOUT, ningún salto de maquetación. El texto se dibuja al instante con la fuente que el dispositivo ya tiene, algo crítico en celulares de gama baja con conexiones lentas, donde descargar una fuente propia añade segundos al first contentful paint. Las fuentes del sistema también tienen el mejor soporte nativo de escrituras: San Francisco en Apple, Segoe UI en Windows, Roboto en Android y Noto Sans como alternativa de reserva amplia de Unicode, que cubre de forma nativa el latino, el tailandés, el hindi, el árabe y los diacríticos del portugués.

**Sin fuentes propias, sin dependencia de Google Fonts.** Es una restricción deliberada. Todo dispositivo de nuestros mercados objetivo trae una sans-serif de sistema de buena calidad, optimizada para su propia pantalla. Cargar una fuente web para reemplazarla cambia rendimiento por control de marca, y todavía no hay marca. Si más adelante se adopta una tipografía de marca, se puede poner al frente de la pila sin tocar el código de ningún componente.

**Cobertura de escrituras:** las pilas de fuentes del sistema manejan de forma nativa el renderizado multiescritura. `system-ui` en Android resuelve a Roboto para el latino y a Noto Sans Thai/Devanagari/Arabic para esas escrituras. En iOS, San Francisco delega en la fuente adecuada de la plataforma según la escritura. No hace falta ninguna sobrescritura de fuente por idioma: lo resuelve el sistema operativo.

### Escala tipográfica

Una escala modular con razón 1.25 (tercera mayor), anclada en el texto de cuerpo de 16px.

| Token | Tamaño | Interlineado | Peso | Uso |
|-------|------|-------------|--------|-----|
| `--text-xs` | 12px | 16px | 400 | Distintivos, epígrafes, marcas de tiempo |
| `--text-sm` | 14px | 20px | 400 | Texto de ayuda, rótulos secundarios, celdas de tabla |
| `--text-base` | 16px | 24px | 400 | Texto de cuerpo, campos de formulario, elementos de lista |
| `--text-lg` | 18px | 28px | 500 | Cuerpo enfatizado, títulos de tarjeta |
| `--text-xl` | 20px | 28px | 600 | Encabezados de sección, títulos de diálogo |
| `--text-2xl` | 24px | 32px | 600 | Títulos de página, encabezados de los widgets del panel |
| `--text-3xl` | 30px | 36px | 700 | Encabezados mayores |
| `--text-4xl` | 36px | 40px | 700 | Métricas destacadas del panel |
| `--text-5xl` | 48px | 48px | 700 | Total del termómetro de recaudación, resultados de la noche electoral |
| `--text-6xl` | 60px | 60px | 700 | Exhibición (nuevo el 2026-12-20) |
| `--text-7xl` | 72px | 72px | 700 | Exhibición (nuevo el 2026-12-20) |
| `--text-8xl` | 96px | 96px | 700 | Exhibición (nuevo el 2026-12-20) |

### Pesos tipográficos

| Token | Peso | Uso |
|-------|--------|-----|
| `--font-normal` | 400 | Texto de cuerpo, la mayoría del contenido |
| `--font-medium` | 500 | Texto enfatizado, elementos de navegación, rótulos de formulario |
| `--font-semibold` | 600 | Encabezados, texto de los botones, títulos de tarjeta |
| `--font-bold` | 700 | Encabezados mayores, métricas destacadas |

### Reglas de tipografía

- **Largo de línea:** máximo 75 caracteres por línea en el texto de cuerpo (legibilidad). En escritorio, las áreas de contenido limitan el ancho; en móvil, el ancho completo es aceptable con los tamaños de fuente móviles.
- **Espaciado entre párrafos:** `--space-4`.
- **Espaciado de los encabezados:** `--space-8` arriba y `--space-3` debajo (más espacio arriba para separarlos del contenido anterior, menos abajo para unirlos con el que sigue).
- **Nada de texto menor de 12px.** Ni siquiera en los epígrafes y las marcas de tiempo: 12px es el piso. En pantallas móviles de baja resolución, un texto más chico no se lee.
- **Tamaños tipográficos del modo de campo:** el texto de cuerpo en modo de campo es `--text-lg` (18px) como mínimo. Los rótulos de formulario son `--text-base` (16px). Los botones de opción de respuesta usan `--text-lg`. Más grandes que lo estándar porque quien está en campo puede estar leyendo en malas condiciones.

---

## Cuadrícula

### Cuadrícula de maquetación de escritorio

```
┌────────────────────────────────────────────────────────────────────────────────────┐
│  Barra lateral (240px / 64px)  │  Contenido (fluido)                               │
│                                │                                                   │
│                                │  ┌──────────────────────────────────────────────┐ │
│                                │  │  Cuadrícula de 12 columnas                   │ │
│                                │  │  Separación entre columnas: --space-6 (24px) │ │
│                                │  │  Ancho máximo: 1280px                        │ │
│                                │  │  Margen: auto (centrado)                     │ │
│                                │  └──────────────────────────────────────────────┘ │
└────────────────────────────────────────────────────────────────────────────────────┘
```

- **Ancho de la barra lateral:** 240px desplegada, 64px plegada (la preferencia se guarda)
- **Área de contenido:** fluida, llena el espacio restante
- **Cuadrícula de contenido:** 12 columnas dentro del área de contenido
- **Separación entre columnas:** `--space-6` (24px)
- **Ancho máximo del contenido:** 1280px (centrado en el área de contenido cuando el viewport lo supera)
- **Relleno del contenido:** `--space-8` a cada lado

### Cuadrícula de maquetación móvil

```
┌──────────────────────────────────────────────┐
│  Contenido a ancho completo                  │
│                                              │
│  Cuadrícula de 4 columnas                    │
│  Separación entre columnas: --space-4 (16px) │
│  Margen de página: --space-4 (16px)          │
│                                              │
└──────────────────────────────────────────────┘
```

- **Sin barra lateral:** contenido a ancho completo
- **4 columnas** dentro del área de contenido
- **Separación entre columnas:** `--space-4` (16px)
- **Margen de página:** `--space-4` (16px) a cada lado

### Cuadrícula de tableta

- **8 columnas**
- **Separación entre columnas:** `--space-4` (16px)
- **Barra lateral:** plegada por defecto, se despliega como superposición

### Patrones de disposición comunes

| Patrón | Columnas en escritorio | Tableta | Móvil |
|---------|----------------|--------|--------|
| Contenido a ancho completo | 12 | 8 | 4 |
| Contenido + detalle en barra lateral | 8 + 4 | 5 + 3 | Apilado (completo + completo) |
| Formulario de dos columnas | 6 + 6 | 4 + 4 | Apilado |
| Panel de tres columnas | 4 + 4 + 4 | 4 + 4 (la tercera pasa de línea) | Apilado |
| Página de ajustes | 3 (navegación) + 9 (contenido) | Completa (pestañas en vez de navegación) | Completa |

### Paneles sueltos

La barra lateral de Core es un *panel suelto*: una superficie elevada con un borde fino y esquinas de `--radius-2xl`, apoyada sobre la superficie hundida, a la que llamamos *el suelo*. El suelo asoma `--panel-gap` entre un panel y el borde de la ventana, entre dos paneles y debajo del último. En un teléfono, la barra de pestañas también es un panel suelto. **Decidido** (Pablo, 2026-12-21) para el sistema de diseño; las decisiones están en el plan de la plataforma, `Onda-Corta/Greengrass` → `docs/plans/core-panels-v1.md`.

**El módulo no tiene panel. Decidido** (Pablo, 2026-12-22), en dos reglas:

1. **El encabezado del módulo es un título pequeño sobre el suelo**, sin superficie y sin línea debajo: la sección del módulo y un chevrón, el nombre del módulo con sus distintivos, y su descripción (`Layout/ModuleHeader`). La página debajo no dibuja título ni ruta de navegación propios.
2. **El contenido del módulo va sobre el suelo**, alineado con el texto del encabezado y a `--panel-gap` entre bloques. Todo panel que haya en él toma las esquinas del panel suelto, `--radius-2xl`: las tarjetas, la vista dividida, los avisos, las cajas con borde de una herramienta.

El módulo se desplaza como una sola pieza, con su encabezado y su pie, desde el borde de arriba de la ventana hasta el de abajo (en un teléfono, hasta la barra de pestañas), así que a su contenido solo lo corta la ventana. *Se conserva para que el cambio de criterio quede a la vista:* del 2026-12-21 al 2026-12-22 el módulo fue él mismo un panel suelto, con su encabezado y su contenido dentro (la decisión 1 del plan de la plataforma), y las tarjetas llevaban `--radius-lg`.

| Token | Valor | Uso |
|-------|-------|-----|
| `--panel-gap` | 16px; 8px por debajo de 768px | El suelo alrededor de un panel suelto |

- **Un panel suelto es tan alto como su contenido.** Termina después de su última fila y de su pie, y debajo asoma el suelo. Una herramienta que se compone a la altura (la cuadrícula del día del Monitor) toma en cambio lo que la ventana deja, hasta su propio mínimo; por debajo de ese mínimo, se desplaza el módulo.
- **Plano junto a otro panel suelto.** Un panel suelto al lado de otro se delimita con `--color-border` y no lleva sombra. El que queda encima de otro, como la barra lateral abierta sobre el módulo entre 768 y 1023 px, con el fondo de la superposición debajo, lleva `--elevation-3`.

---

## Elevación

La elevación (la profundidad de la sombra) comunica el apilamiento: qué está encima de qué.

| Token | Sombra | Uso |
|-------|--------|-----|
| `--elevation-0` | ninguna | Elementos planos, filas de tabla |
| `--elevation-1` | ninguna | Tarjetas, superficies elevadas. Era `0 1px 2px rgba(0,0,0,0.05)` hasta el 2026-12-20: en la base, las tarjetas y la barra lateral quedan planas, delimitadas por `--color-border`, en ambos modos |
| `--elevation-2` | `0 2px 4px rgba(0,0,0,0.1)` | Desplegables, globos contextuales |
| `--elevation-3` | `0 4px 8px rgba(0,0,0,0.1)` | Modales, paneles laterales, paneles flotantes |
| `--elevation-4` | `0 8px 16px rgba(0,0,0,0.15)` | Avisos emergentes, snackbars |

### Reglas

- **Las tarjetas** usan `--elevation-1`. Al pasar el cursor (si son interactivas), suben a `--elevation-2`.
- **Los desplegables y los globos contextuales** usan `--elevation-2`.
- **Los modales y los paneles laterales** usan `--elevation-3`.
- **Los avisos emergentes** usan `--elevation-4` (el más alto: flotan por encima de todo).
- **La barra lateral** usa `--elevation-1` en escritorio. En móvil (como superposición), `--elevation-3`.
- **La elevación no se acumula:** si un modal contiene un desplegable, el desplegable usa `--elevation-3` (el mismo que el modal, pero dibujado encima con z-index), no `--elevation-5`.

---

## Bordes y radio

| Token | Valor | Uso |
|-------|-------|-----|
| `--radius-none` | 0px | Sin redondeo (celdas de tabla, algunos campos) |
| `--radius-sm` | 2px | Distintivos, etiquetas, elementos pequeños (4px hasta el 2026-12-20) |
| `--radius-md` | 4px | Botones, campos (6px hasta el 2026-12-20) |
| `--radius-lg` | 6px | Modales, paneles laterales (8px hasta el 2026-12-20; también las tarjetas hasta el 2026-12-22) |
| `--radius-xl` | 8px | Cuadros de diálogo, paneles flotantes (12px hasta el 2026-12-20) |
| `--radius-2xl` | 16px | Un panel que se separa de su contenedor, con el fondo del módulo alrededor; primer uso, el panel deslizante del flujo del Builder (nuevo; Pablo, 2026-12-19: 16, no 24). Desde el 2026-12-21, todo panel suelto (Cuadrícula § Paneles sueltos). Desde el 2026-12-22, todo panel sobre el suelo: las tarjetas, la vista dividida, los avisos |
| `--radius-full` | 9999px | Avatares, distintivos en forma de píldora, botones circulares |

### Reglas

- **Botones:** `--radius-md`
- **Campos de formulario:** `--radius-md`
- **Tarjetas y todo otro panel sobre el suelo:** `--radius-2xl` (Pablo, 2026-12-22; `--radius-lg` hasta entonces)
- **Modales:** `--radius-xl` (solo las esquinas superiores en las hojas inferiores de móvil)
- **Paneles sueltos:** `--radius-2xl`
- **Avatares:** `--radius-full`
- **Etiquetas y distintivos:** `--radius-sm`

---

## Iconografía

### Sistema de iconos

- **Biblioteca de iconos:** Lucide Icons (código abierto, licencia MIT, cuadrícula consistente de 24px, más de 1000 iconos). Autoalojada, sin dependencia externa.
- **Tamaño por defecto:** 20px (dentro de una caja de 24px que deja relleno para el área táctil)
- **Grosor de trazo:** 1.5px (coincide con el peso visual de la fuente Inter en los tamaños de cuerpo)

<!-- REVISIT: El original justifica el grosor de trazo diciendo que "coincide con el peso visual de la fuente Inter", pero este mismo documento y la ADR-011 descartan Inter y fijan la pila de fuentes del sistema. La afirmación se traduce tal como está, sin corregirla. -->

### Tamaños de icono

| Token | Tamaño | Uso |
|-------|------|-----|
| `--icon-xs` | 14px | En línea con texto pequeño, iconos de distintivo |
| `--icon-sm` | 16px | En línea con el texto de cuerpo, iconos de los campos de formulario |
| `--icon-md` | 20px | Elementos de navegación, iconos de botón, iconos de los elementos de lista |
| `--icon-lg` | 24px | Encabezados de sección, iconos sueltos |
| `--icon-xl` | 32px | Iconos de funcionalidad, ilustraciones de estado vacío |
| `--icon-2xl` | 48px | Ilustraciones destacadas, incorporación |

### Reglas de los iconos

- **Los iconos direccionales se reflejan en RTL.** Las flechas, los chevrones y los indicadores direccionales se invierten en horizontal en modo RTL. Los iconos no direccionales (marcas de verificación, estrellas, etc.) no se invierten. El componente de icono lo resuelve reconociendo las propiedades lógicas de CSS.
- **El color sigue al texto.** Los iconos heredan por defecto el color del texto adyacente. Solo se sobrescribe en los indicadores de estado (marcas verdes, errores en rojo).
- **Nada de iconos decorativos.** Todo icono transmite un significado o ayuda a navegar. Los iconos van acompañados de rótulos de texto (salvo en los botones de solo icono, que exigen un globo de ayuda o un aria-label).
- **Iconos del modo de campo:** `--icon-lg` (24px) como mínimo. La mayoría de los iconos de acción usan `--icon-xl` (32px) para que sea más fácil tocarlos.

---

## Movimiento

### Transiciones predeterminadas

| Token | Duración | Curva de aceleración | Uso |
|-------|----------|--------|-----|
| `--duration-fast` | 100ms | ease-out | Estados al pasar el cursor, anillos de foco |
| `--duration-normal` | 200ms | ease-in-out | Cambio de pestañas; apertura y cierre del panel de detalle y de la bandeja de notificaciones |
| `--duration-slow` | 300ms | ease-in-out | Apertura y cierre de modales, deslizamiento del panel lateral |
| `--duration-slower` | 500ms | ease-in-out | Transiciones de página, animaciones de elementos grandes |
| `--duration-panel` | 600ms | `--easing-panel` | Un panel suelto que recorre su propio ancho: la barra lateral al plegarse, el panel del cruce del Builder |
| `--duration-menu` | 520ms | `--easing-panel` | El panel de titulares, las filas de la cuenta, la navegación del teléfono |
| `--duration-fold` | 280ms | `--easing-panel` | Una sección de la barra lateral al plegarse y desplegarse |

Las tres últimas duraciones y `--easing-panel`, `cubic-bezier(.6, 0, .2, 1)`, están **Decididas** (Pablo, 2026-12-21) para los paneles sueltos de Core, con los valores que él juzgó en los prototipos: a 500ms el panel del cruce del Builder se sentía brusco, y la curva, que frena durante más tiempo del que tarda en arrancar, es la que aprobó allí. Hasta esa fecha los paneles se abrían y se cerraban con `--duration-normal`; el panel de detalle y la bandeja de notificaciones lo siguen haciendo (`navigation-shell.md` § Interaction Specifications). Las tres valen 0ms con movimiento reducido, como toda duración, y bajan a `--duration-fast` en el modo de campo, como `--duration-normal` y `--duration-slow`. Los tokens corren en la muestra `site-wf/shell/motion-tokens.html`.

### Reglas de movimiento

- **Respeta `prefers-reduced-motion`.** Cuando el sistema operativo está configurado para reducir el movimiento, todas las transiciones son instantáneas (duration: 0ms). No es opcional: es un requisito de accesibilidad.
- **Nada de rebotes ni física de resorte.** El movimiento es funcional, no lúdico. Los elementos se mueven para comunicar cambios de estado (un panel que se abre, un elemento que se añade o se quita, una carga), no para entretener.
- **Transformaciones, no barridos.** Las cosas se trasladan, giran o cambian de opacidad, y una caja cambia de tamaño de forma continua. Nada se revela ni se oculta con un recorte: un panel suelto que cruza a otro lo empuja, y los únicos bordes que cortan algo son los de la ventana y los del propio panel suelto. **Decidido** (Pablo, 2026-12-21), junto con las dos reglas que siguen.
- **Un panel suelto es tan alto como su contenido** (Cuadrícula § Paneles sueltos). Cuando su contenido cambia, su altura lo sigue de forma continua.
- **Una franja de color nunca cambia de tamaño de golpe.** La franja de marca conserva su altura cuando la barra lateral se pliega. Una banda de color que tiene que cambiar de tamaño lo hace de forma continua, al ritmo de lo que la mueve.
- **Modo de campo: movimiento mínimo.** En el modo de campo, las transiciones bajan a `--duration-fast` o se eliminan. En campo se trabaja rápido y la interfaz tiene que seguirle el paso.
- **Indicadores de carga:** un pulso o una rotación sutil, no animaciones complejas. El icono de sincronización gira; los esqueletos de carga laten. Hasta ahí llegan los estados de carga animados.
- **Nada de animaciones de entrada al cargar la página.** El contenido aparece de inmediato. Las entradas escalonadas pierden tiempo y empeoran el rendimiento percibido, justo lo contrario de lo que necesitan los dispositivos de gama baja.

---

## Escala de z-index

Una escala de z-index acotada para evitar las guerras de z-index:

| Token | Valor | Uso |
|-------|-------|-----|
| `--z-base` | 0 | Contenido por defecto |
| `--z-raised` | 10 | Encabezados fijos, botones de acción flotantes |
| `--z-dropdown` | 20 | Desplegables, globos contextuales, globos de ayuda |
| `--z-sidebar` | 30 | Barra lateral (cuando se superpone al contenido en móvil) |
| `--z-modal` | 40 | Modales, paneles laterales |
| `--z-toast` | 50 | Avisos emergentes |
| `--z-overlay` | 60 | Fondos de superposición de los modales |
| `--z-panic` | 100 | Pantalla de bloqueo del botón de pánico (siempre encima) |

---

## Densidad

El sistema de diseño admite dos modos de densidad para adaptarse a contextos distintos:

| Modo | Uso | Diferencias |
|------|-----|-------------|
| **Predeterminada** | Móvil, modo de campo, interfaces de cara al voluntariado | Áreas táctiles más grandes (44px+), más espaciado, texto más grande |
| **Compacta** | Administración en escritorio, pantallas con mucha información | Filas más bajas (36px), espaciado más ajustado, las tablas de datos muestran más en pantalla |

La densidad no la configura quien usa el sistema: la determinan el dispositivo y el contexto:
- **Móvil:** siempre densidad predeterminada
- **Modo de campo:** siempre densidad predeterminada
- **Escritorio:** densidad compacta en las vistas de lista y las tablas de datos, densidad predeterminada en los formularios y las áreas de contenido

---

## Preguntas abiertas

1. **Personalización de los iconos.** ¿Deberían las organizaciones poder personalizar el juego de iconos (por ejemplo, reemplazar el icono de "persona" por defecto con una alternativa culturalmente adecuada)? Prioridad baja, pero relevante en contextos del Sur Global.

2. **Estilos de impresión.** ¿Debería el sistema de diseño incluir tokens específicos para impresión? Algunas pantallas se imprimirán (informes de cumplimiento, estados de fin de año, hojas de registro de entrada a los eventos). Los tokens de impresión quitarían el color, ajustarían el espaciado al papel y usarían fuentes serif para la legibilidad.

<!-- Resuelto el 2026-12-20: la paleta por defecto era genérica (azul principal, neutros pizarra) hasta que la base de Onda Corta la sustituyó por neutros cálidos y el rojo de la piel Demo. Los neutros pasaron a fríos el 2026-12-27. -->
<!-- REVISIT: La paleta de color para visualización de datos (chart-1 a chart-8) necesita cerrarse con una paleta secuencial y otra categórica seguras para el daltonismo. Considerar paletas ya establecidas como ColorBrewer o las de Tableau. -->
