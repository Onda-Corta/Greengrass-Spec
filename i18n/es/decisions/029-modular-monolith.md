# ADR-029: El monolito modular

**Estado:** Aceptada
**Fecha:** 2026-12-16
**Fuentes:** la revisión de arquitectura del 2026-12-11 y su contraste con el código (2026-12-15), recogidos en `Onda-Corta/core-frame` `docs/plans/production-beta-v1.md` (§ What the review overrides, § Decisions); `design/architecture/system.md`; `decisions/001-platform-architecture.md`, `decisions/019-central-services-and-metered-billing.md`, `decisions/022-core-modules-and-lanes.md`, `decisions/024-event-bus-as-federation.md`, `decisions/025-identity-per-client.md`; la especificación del Core (`Onda-Corta/Greengrass-Core`) § 1, § 3, § 7, § 8, § 17

## Contexto

El 2026-12-11, una revisión de arquitectura externa leyó las demos que corren en core.ondacorta.net y la especificación que las respalda. Sus hallazgos sobre las demos se contrastaron con el código el 2026-12-15: una sola contraseña compartida delante de todas las herramientas, ninguna autenticación propia en las herramientas, una API que le devuelve los datos de cualquier cliente a quien lo nombre, un cliente que se añade bifurcando un repositorio. Son problemas de las demos, y se corrigen en las demos.

La revisión también dijo cómo debe construirse la plataforma de producción, y ahí discrepa del corpus. El corpus describe los módulos por sus manifiestos ([ADR-022 § El contrato de módulo](022-core-modules-and-lanes.md#el-contrato-de-módulo)) y nunca dice qué forma tiene el código. Aísla a los clientes dándole a cada uno una instancia completa, con su propio servicio de identidad ([ADR-025](025-identity-per-client.md)), y elige una pila de servicios separados: Redis, Meilisearch, NATS JetStream, Kubernetes ([system.md § Stack tecnológico](../design/architecture/system.md#stack-tecnológico)). La revisión propone un solo código servido por un solo servidor web, cada herramienta un módulo dentro de él, con las organizaciones como registros en un solo PostgreSQL y el mismo código desplegable de tres maneras.

El 2026-12-15, Pablo decidió que la revisión prevalece sobre la especificación del Core y las ADR donde chocan, y que donde la revisión no dice nada, la especificación sigue en pie. Ese mismo día decidió las preguntas que la revisión dejó abiertas: cuántos despliegues corre la beta, los frameworks, la API interna, el transporte de los eventos, la captura del monitor. El 2026-12-16 decidió el proveedor de inferencia y la regla de residencia, y puso el alojamiento en evaluación. Esta ADR recoge en el corpus la arquitectura de la revisión y esas decisiones, y enmienda las ADR con las que choca.

Lo que la especificación sigue rigiendo, porque la revisión no dice nada de ello: TypeScript sobre Node.js; SvelteKit con renderizado en el servidor; un enrutador de modelos por despliegue, bajo la política de proveedores del cliente, con BYOM ([spec/harness.md](../spec/harness.md)); las passkeys primero ([ADR-016](016-cross-cutting-resolutions.md)); el almacenamiento compatible con S3; las especificaciones de seguridad y cumplimiento; lo que contiene el MVP.

| Punto | Situación |
|---|---|
| Un solo código, un solo servidor, las herramientas como módulos | Decidido (la revisión, en vigor por la decisión de Pablo del 2026-12-15) |
| Las organizaciones como registros; tres destinos de despliegue | Decidido (la revisión) |
| Un despliegue por cliente en la beta | Decidido (Pablo, 2026-12-15) |
| El módulo de cuentas | Decidido (la revisión) |
| El acceso, comprobado en el servidor | Decidido (la revisión) |
| El módulo de persistencia | Decidido (la revisión) |
| La API interna como JSON-RPC 2.0 en `/rpc` | Decidido (Pablo, 2026-12-15) |
| PostgreSQL para los datos, los trabajos, la caché, la búsqueda y los ajustes; archivos compatibles con S3 | Decidido (la revisión) |
| Los clientes como datos | Decidido (la revisión) |
| Tres procesos que escalan por separado | Decidido (la revisión) |
| OpenTofu o Terraform más Ansible, en el mismo repositorio | Decidido (la revisión) |
| Hono para las API y SvelteKit para las pantallas, en un solo servidor Node | Decidido (Pablo, 2026-12-15) |
| Eventos: una bandeja de salida, y el bus sobre HTTPS; sin NATS | Decidido (Pablo, 2026-12-15), más allá de la revisión |
| Inferencia: OpenRouter ahora, Nous Portal después, BYOM por cliente | Decidido (Pablo, 2026-12-16), más allá de la revisión |
| La captura del monitor como servicio central | Decidido (Pablo, 2026-12-15), más allá de la revisión |
| Residencia: una jurisdicción que elige el cliente, por defecto la UE | Decidido (Pablo, 2026-12-16), más allá de la revisión |
| El alojamiento | Abierto (Green Mini en evaluación) |

### Conflictos que resuelve esta ADR

1. **[ADR-001 § Afiliación en vez de multiorganización monolítica](001-platform-architecture.md#afiliación-en-vez-de-multiorganización-monolítica)** rechaza un sistema compartido en el que las organizaciones son subdivisiones. La revisión hace de las organizaciones registros en un solo código que puede correr como un despliegue compartido. Resuelto: queda sin efecto. La soberanía descansa ahora en la acotación por organización en un solo lugar y en la elección del destino de despliegue, no en instancias separadas por diseño. La gobernanza que describe, organizaciones unidas solo por contratos voluntarios, sigue en pie.
2. **[ADR-001 § Arquitectura de organización única con aislamiento por niveles](001-platform-architecture.md#arquitectura-de-organización-única-con-aislamiento-por-niveles)** le da a cada organización su propia base de datos y su propia instancia de la aplicación, y rechazó el aislamiento lógico en una base de datos compartida. La revisión conserva las dos formas como destinos de despliegue, y la beta corre un despliegue por cliente. Se nombra, no se resuelve: los cuatro niveles de aislamiento y sus mecanismos (contenedores en un clúster compartido, un clúster aparte, una cuenta de nube aparte) no se han hecho corresponder con los tres destinos. REVISIT: hacer corresponder los niveles con los destinos de despliegue.
3. **[ADR-001 § Residencia de datos por país](001-platform-architecture.md#residencia-de-datos-por-país)** guarda los datos en un país que elige la organización, con GreenGrass operando infraestructura en cada país de destino. Resuelto por la decisión de Pablo del 2026-12-16: los datos se guardan en una jurisdicción que elige el cliente, por defecto la UE.
4. **[ADR-022 § Dos carriles sobre una misma infraestructura](022-core-modules-and-lanes.md#dos-carriles-sobre-una-misma-infraestructura)** dice que cada cliente corre su propia instancia. Resuelto: un cliente es una organización, y un despliegue por cliente es cómo corre la beta, no lo que exige la arquitectura.
5. **[ADR-024 § Dentro de una organización: el flujo de eventos se vuelve la columna vertebral de integración](024-event-bus-as-federation.md#dentro-de-una-organización-el-flujo-de-eventos-se-vuelve-la-columna-vertebral-de-integración)** y su comprobación de NATS. Resuelto por decisión de Pablo: el flujo de eventos es una tabla de bandeja de salida en PostgreSQL, y el bus corre sobre HTTPS. NATS y su marca **Verificar:** desaparecen. Todo lo demás que decide la ADR-024 sigue en pie.
6. **[ADR-025 § Cada instancia corre su propio servicio de identidad y guarda sus propias cuentas](025-identity-per-client.md#cada-instancia-corre-su-propio-servicio-de-identidad-y-guarda-sus-propias-cuentas)**. Resuelto: la identidad es el módulo de cuentas. Mientras cada cliente tenga su propio despliegue, una cuenta sigue viviendo en un solo despliegue, así que lo que la ADR-025 cede y elimina no cambia en la beta.
7. **[ADR-019 § Los servicios centrales se ejecutan por organización y no conservan nada](019-central-services-and-metered-billing.md#los-servicios-centrales-se-ejecutan-por-organización-y-no-conservan-nada)** ya permite un corpus compartido construido con fuentes públicas. La captura del monitor pasa a ser uno de esos servicios. Resuelto: no hay conflicto de fondo; la ADR-019 recibe una nota.
8. **[system.md § Stack tecnológico](../design/architecture/system.md#stack-tecnológico)** nombra Redis, BullMQ o Graphile Worker, Meilisearch, NATS JetStream, Kubernetes y Terraform/OpenTofu. Resuelto: la pila de abajo reemplaza esas filas; las demás siguen en pie.

## Decisión

### Un solo código, un solo servidor, módulos

Decidido (la revisión).

El producto es un solo proyecto en un solo repositorio, construido y desplegado por una sola cadena. Lo sirve un solo servidor web, y cada herramienta (el Constructor, Advocates, los monitores, el Fideicomiso de coalición y las demás) es un módulo dentro de él. Un módulo es código del mismo proyecto que llama a los módulos del Core por sus interfaces de TypeScript; no es un servicio aparte con su propio despliegue. El manifiesto de [ADR-022 § El contrato de módulo](022-core-modules-and-lanes.md#el-contrato-de-módulo) sigue describiendo lo que añade un módulo, y activar un módulo para un cliente sigue siendo un ajuste.

El repositorio es `Onda-Corta/Greengrass`. Pablo decidió el 2026-12-16 que el nombre es solo del repositorio: el código, la interfaz y los documentos siguen diciendo «Core», y el nombre del Core sigue abierto.

### Las organizaciones como registros, y tres destinos de despliegue

Decidido (la revisión). Un despliegue por cliente en la beta: Decidido (Pablo, 2026-12-15).

Una organización es un registro, y todos los demás registros van atados a una organización. El mismo código corre de tres maneras:

- **Un despliegue compartido** por varios clientes, con la acotación por organización separándolos.
- **Un despliegue por cliente:** su propio servidor web, sus procesos de trabajo, su PostgreSQL y su bucket.
- **La infraestructura del propio cliente**, el caso autoalojado.

La beta corre un despliegue por cliente desde el principio. Así, un error de acotación no puede cruzar de un cliente a otro, y la base de datos y las llaves de cada cliente son suyas. El código sigue llevando la organización y acotando por ella en todas partes, de modo que un despliegue compartido sigue siendo posible más adelante. El costo es de operación: cada despliegue, migración, copia de seguridad y alerta corre una vez por cliente, así que el código de infraestructura y la CI tratan «todos los despliegues» como la unidad. Todo lo que cruza entre clientes, el Fideicomiso de coalición entre ello, cruza entre despliegues por el bus (abajo). Descartado: un solo despliegue compartido; una beta compartida con una prueba por cliente antes de la 1.0.

### El módulo de cuentas

Decidido (la revisión).

Un módulo de cuentas en el Core es dueño de las organizaciones, los usuarios, los roles y las sesiones. Todos los demás módulos le preguntan quién pregunta y qué puede ver; ningún módulo guarda sus propios usuarios ni sus propias sesiones. Cómo entra una persona no cambia: las passkeys primero y las alternativas de la [ADR-016](016-cross-cutting-resolutions.md), con la revocación de sesiones y la recuperación de cuentas a cargo de este módulo.

### El acceso, comprobado en el servidor

Decidido (la revisión).

Cada solicitud se comprueba en el servidor contra el usuario que ha iniciado sesión y sus roles. El navegador nunca elige qué datos ve: una organización o un cliente nombrado en una solicitud se contrasta con lo que el usuario puede ver, nunca se da por bueno.

### El módulo de persistencia y la API interna

El módulo de persistencia: Decidido (la revisión). La API interna: Decidido (Pablo, 2026-12-15).

Un solo módulo de persistencia es dueño de la conexión con PostgreSQL y es el único código que escribe SQL. Es el único lugar de la acotación por organización, las reglas de acceso y el registro de auditoría. Los módulos lo llaman por una interfaz asíncrona de TypeScript. La CI falla ante cualquier SQL escrito fuera de él.

Los procesos de fuera del código llegan a las mismas operaciones por una API interna: **JSON-RPC 2.0 sobre HTTP en `/rpc`, un método por cada llamada de la interfaz de persistencia, con el despachador generado a partir de la interfaz.** Cada proceso que llama tiene su propia credencial de servicio, y cada llamada se audita bajo ella. Los procesos de trabajo son parte del código, así que importan el módulo de persistencia directamente, con su propia conexión del pool; el módulo sigue siendo el único dueño del SQL. La API interna sirve a la cadena de captura y resumen del monitor (Python) y a un renderizador aparte. Esto lee los «procesos separados» de la revisión como procesos de fuera del código. Descartado: una API REST interna con la forma de la pública; el RPC tipado de Hono.

### PostgreSQL para los datos, los trabajos, la caché, la búsqueda y los ajustes

Decidido (la revisión).

Un PostgreSQL por despliegue guarda todos los registros, cada uno atado a una organización. También lleva lo que el corpus les daba a servicios separados:

| Necesidad | Antes | Ahora |
|---|---|---|
| Trabajos | BullMQ sobre Redis, o Graphile Worker | Un módulo de cola de trabajos en el Core, construido sobre PostgreSQL |
| Caché | Redis | PostgreSQL |
| Búsqueda | Meilisearch o la búsqueda de texto completo de PostgreSQL | La búsqueda de texto completo de PostgreSQL |
| Ajustes | (las demos: el almacenamiento del navegador del visitante) | PostgreSQL, por usuario y por organización |

No hay Redis ni Meilisearch.

### Archivos en almacenamiento compatible con S3

Decidido (la revisión; sin cambios respecto del corpus).

Los archivos viven en almacenamiento de objetos compatible con S3, el único almacén que queda fuera de PostgreSQL. En un despliegue por cliente, cada cliente tiene su propio bucket.

### Los clientes como datos

Decidido (la revisión).

La estrategia, la marca y los ajustes de un cliente son registros de su organización, que se añaden y se editan sin un desarrollador. En las demos, cada cliente es un repositorio y un sitio; en la plataforma, el formato del paquete del cliente pasa a ser las tablas de la organización, y el equipo de la organización las edita en el producto.

### Tres procesos

Decidido (la revisión).

La aplicación web, los procesos de trabajo y la base de datos corren como tres procesos que escalan por separado, en cualquier nube o en infraestructura autoalojada. Los procesos de trabajo hacen la redacción, los renderizados, los resúmenes periódicos y las tareas programadas. Kubernetes no es necesario; queda a la espera del paquete autoalojado, si lo necesita.

### Infraestructura como código

Decidido (la revisión).

OpenTofu o Terraform más Ansible, en el mismo repositorio que el código. Un solo módulo crea el despliegue de un cliente, con el cliente como entrada; el de pruebas (*staging*) se hace igual. Donde el alojamiento no tiene API de aprovisionamiento, OpenTofu se queda con lo que sí la tiene (DNS, almacenamiento de objetos) y Ansible configura los servidores.

### Hono y SvelteKit en un solo servidor Node

Decidido (Pablo, 2026-12-15).

Hono sirve las API: la API REST pública en `/api/v1`, la API interna en `/rpc` y los webhooks de los canales. SvelteKit, con renderizado en el servidor y mejora progresiva, sirve el marco y las pantallas de cada módulo. Los dos corren en un solo proceso de Node. Los dos reciben un `Request` y devuelven un `Response`, así que los manejadores de las demos se portan con pocos cambios, y los documentos OpenAPI de la API pública se generan a partir de sus esquemas de Zod. Descartado: SvelteKit solo, con rutas `+server.ts`; Fastify con SvelteKit.

### Eventos: una bandeja de salida, y el bus sobre HTTPS

Decidido (Pablo, 2026-12-15). Es decisión de Pablo, no de la revisión: la revisión no dice nada del transporte de los eventos.

Dentro de un despliegue, el flujo de eventos es una tabla de bandeja de salida (*outbox*) en su PostgreSQL, escrita en la misma transacción que el cambio que registra. Entre despliegues, el bus corre sobre HTTPS. El filtro de exportación convierte la bandeja de salida en lotes firmados y cifrados bajo las llaves del contrato; el receptor los trae por cursor (`GET /bus/v1/exports/<contract>?after=<cursor>`) a su destino de importación. No hay NATS.

Solo cambia el transporte. Todo lo que decide la [ADR-024](024-event-bus-as-federation.md) sigue en pie: el filtro de exportación en el origen, denegar por defecto; el destino de importación que marca como no confiables los eventos entregados; las llaves de contrato; las versiones de esquema declaradas por exportación; los consumidores duraderos. La marca **Verificar:** sobre las funciones de NATS entre cuentas desaparece, porque NATS ya no se usa. Descartado: NATS JetStream en cada despliegue desde el principio; la bandeja de salida ahora y NATS para el bus más adelante.

### Proveedores de inferencia detrás del enrutador de modelos

Decidido (Pablo, 2026-12-16). Más allá de la revisión, que no nombra proveedor.

El enrutador de modelos de [spec/harness.md](../spec/harness.md) envía las llamadas a modelos por defecto de la plataforma a **OpenRouter**, con la retención cero de datos impuesta, una lista de proveedores permitidos y el enrutado dentro de la región en la UE. El enrutado en la UE viene con el plan Business de OpenRouter, que es un gasto que aprueba Pablo; los registros de cuenta y facturación pueden quedar en EE. UU. **Nous Portal** se añade como segundo proveedor cuando se hayan leído sus condiciones sobre datos. Cada cliente conserva un espacio **BYOM**: cualquier endpoint compatible con OpenAI, incluido uno autoalojado, con su llave en el almacén de llaves del despliegue. La política de proveedores del cliente por clase de datos decide qué datos pueden ir a qué proveedor. El resumidor del monitor llama al enrutador por la API interna, así que sus llamadas se miden y tienen tope por cliente. Descartado: Nous Portal por defecto; los dos proveedores desde el principio.

### La captura del monitor como servicio central

Decidido (Pablo, 2026-12-15). Más allá de la revisión, que solo dice que la captura sigue corriendo por separado y alimenta su módulo.

La captura de medios de radio y televisión (`ffmpeg` escribiendo segmentos en el almacenamiento de objetos) corre una sola vez para todos los clientes, como servicio central en el sentido de la [ADR-019](019-central-services-and-metered-billing.md): construida con fuentes públicas, compartida entre clientes, alimentando el despliegue de cada cliente. La transcripción y los resúmenes se quedan en el Mac mini que los corre hoy, que trae los segmentos y se pone al día después de una caída, de modo que una caída retrasa el Monitoreo de radio y TV en vez de dejar huecos. Su costo se reparte como decidió el plan de ajustes: el resumen neutral a la organización, cada lente a su principal. Sacar la transcripción de esa máquina es un paso posterior y aparte. Dónde corre la captura depende del alojamiento, abajo.

### Alojamiento y residencia

Residencia: Decidido (Pablo, 2026-12-16). El alojamiento: Abierto.

Los datos de un cliente se guardan en una jurisdicción que elige el cliente, por defecto la UE. El alojamiento en la UE es aceptable para los clientes puertorriqueños. Descartado: los datos en el propio país del cliente por defecto; decidirlo cliente por cliente.

El alojamiento está abierto. Green Mini, que alquila equipos Mac dedicados en dos centros de datos de los Países Bajos, está en evaluación por sí solo, en una prueba que mide un despliegue de pruebas, una restauración de PostgreSQL a un punto en el tiempo, los renderizados, la transcripción y el costo. Si pasa, y si la plataforma corre nativa en macOS o en máquinas virtuales Linux sobre cada Mac, queda abierto hasta que la prueba informe. DigitalOcean, elegido el 2026-12-15, dejó de ser la opción por defecto el 2026-12-16 y no se compara. OpenTofu más Ansible sigue en pie, sea cual sea el alojamiento.

### Orden interno: avisos de enmienda

Esta ADR añade una nota fechada **Enmendada por** al principio de la [ADR-001](001-platform-architecture.md), la [ADR-019](019-central-services-and-metered-billing.md), la [ADR-022](022-core-modules-and-lanes.md), la [ADR-024](024-event-bus-as-federation.md) y la [ADR-025](025-identity-per-client.md). Su texto bajo las notas queda como registro. [system.md § Topología del sistema](../design/architecture/system.md#topología-del-sistema) y [§ Stack tecnológico](../design/architecture/system.md#stack-tecnológico) apuntan aquí.

## Consecuencias

**Beneficios:**
- Un solo lugar impone la acotación por organización, las reglas de acceso y el registro de auditoría, y la CI puede comprobar que nada lo rodea
- Un cliente se añade como datos, sin repositorio ni desarrollador
- PostgreSQL y el almacenamiento de objetos son los únicos servicios con estado que hay que operar, respaldar y proteger
- El mismo código sirve un despliegue compartido, uno por cliente y uno autoalojado
- El bus conserva todas las reglas de la ADR-024 y pierde una dependencia cuyas funciones nunca se confirmaron

**Costos:**
- Con un despliegue por cliente, cada despliegue, migración, copia de seguridad y alerta corre una vez por cliente
- Un error de acotación o de acceso en el módulo de persistencia alcanzaría a todas las organizaciones de un despliegue compartido; la beta lo evita desplegando por cliente, no por diseño
- La búsqueda de texto completo de PostgreSQL perdona menos las erratas que Meilisearch
- El enrutado en la UE de OpenRouter necesita su plan Business, y sus registros de cuenta pueden quedar en EE. UU.
- Operar el alojamiento nosotros mismos, si Green Mini pasa, supone operar nosotros las copias de seguridad y las restauraciones de PostgreSQL

**Restricciones:**
- Nada de SQL fuera del módulo de persistencia
- Ninguna solicitud se atiende sobre una organización o un cliente que nombra el navegador sin contrastarlo con el usuario que ha iniciado sesión
- Cada registro lleva su organización, aunque cada cliente tenga su propio despliegue
- El flujo entre clientes es el bus y nada más
- Las llamadas a modelos pasan por el enrutador, bajo la política de proveedores del cliente

**ADR relacionadas:** [ADR-001](001-platform-architecture.md) (afiliación en vez de multiorganización monolítica, sin efecto; niveles y residencia, enmendados), [ADR-016](016-cross-cutting-resolutions.md) (las passkeys primero; BYOM), [ADR-017](017-sharing-contract-trust-model.md) (el contrato que lleva el bus), [ADR-018](018-ai-agent-posture.md) (la postura a la que sirve el enrutador), [ADR-019](019-central-services-and-metered-billing.md) (la captura como servicio central), [ADR-022](022-core-modules-and-lanes.md) (los módulos; una instancia por cliente, enmendado), [ADR-024](024-event-bus-as-federation.md) (el bus sobre HTTPS; NATS fuera), [ADR-025](025-identity-per-client.md) (la identidad en el módulo de cuentas)
