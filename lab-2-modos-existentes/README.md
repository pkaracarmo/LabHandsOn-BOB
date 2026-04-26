# 🎭 LAB 2: El Poder de los Modos

> **📖 IMPORTANTE:** Para una mejor experiencia de lectura, activa el **Markdown Preview**:
> - Presiona `Cmd + Shift + V` (Mac) o `Ctrl + Shift + V` (Windows/Linux)
> - O haz clic derecho en este archivo y selecciona "Open Preview"
> - Esto te permitirá ver las imágenes, diagramas y formato correctamente

![Modos Banner](../assets/lab2-modos.png)

**Duración:** 12 minutos  
**Dificultad:** ⭐⭐ Intermedio  
**Modos de Bob:** Ask (❓), Plan (📋), Code (💻), Advanced (🛠️), Orchestrator (🔀)

## 🎯 Objetivos de Aprendizaje

Al finalizar este laboratorio, serás capaz de:
- ✅ Entender qué son los modos de Bob y por qué son únicos
- ✅ Cambiar entre diferentes modos según la tarea
- ✅ Usar Code Mode para implementar funcionalidades
- ✅ Usar Plan Mode para diseñar soluciones
- ✅ Usar Ask Mode para entender código existente
- ✅ Comparar Bob con otras herramientas de IA

## 🎭 Los Modos de Bob - Tu Equipo de Expertos

Imagina que Bob es como tener 5 expertos diferentes en tu equipo, cada uno especializado en una tarea específica:

```mermaid
graph LR
    A[Tu Tarea] --> B{¿Qué necesitas?}
    B -->|Entender código| C[❓ Ask Mode]
    B -->|Diseñar solución| D[📋 Plan Mode]
    B -->|Escribir código| E[💻 Code Mode]
    B -->|Herramientas avanzadas| F[🛠️ Advanced Mode]
    B -->|Coordinar tareas complejas| G[🔀 Orchestrator Mode]
```

### 📊 Tabla Comparativa de Modos

| Modo | Cuándo Usarlo | Ejemplo de Uso | Herramientas Disponibles |
|------|---------------|----------------|--------------------------|
| ❓ **Ask** | Necesitas entender algo o hacer preguntas | "¿Cómo funciona este módulo de autenticación?" | Lectura de archivos, análisis de código |
| 📋 **Plan** | Necesitas diseñar o planificar una solución | "Diseña la arquitectura de un sistema de pagos" | Diagramas, análisis de requisitos |
| 💻 **Code** | Necesitas implementar código | "Crea el modelo User con validaciones" | Lectura/escritura de archivos, ejecución de comandos |
| 🛠️ **Advanced** | Necesitas herramientas externas (MCP, Browser, Skills) | "Busca las mejores prácticas de seguridad en la web" | Todo lo de Code + MCP + Browser + Skills |
| 🔀 **Orchestrator** | Proyectos complejos que requieren múltiples modos | "Implementa un sistema completo de e-commerce" | Delegación de tareas a otros modos |

### 🔍 Descripción Detallada de Cada Modo

#### ❓ Ask Mode - El Consultor
**Propósito:** Responder preguntas y explicar código sin modificarlo.

**Características:**
- Analiza código existente
- Explica conceptos y arquitecturas
- Identifica problemas potenciales
- Sugiere mejoras sin implementarlas

**Cuándo usar:**
- Necesitas entender código legacy
- Quieres revisar la lógica de negocio
- Buscas explicaciones sobre frameworks o librerías

#### 📋 Plan Mode - El Arquitecto
**Propósito:** Diseñar soluciones antes de implementarlas.

**Características:**
- Crea diagramas de arquitectura
- Analiza requisitos y casos de uso
- Propone múltiples alternativas
- Considera seguridad y escalabilidad

**Cuándo usar:**
- Antes de comenzar un proyecto nuevo
- Para refactorizar sistemas complejos
- Cuando necesitas documentar arquitectura

#### 💻 Code Mode - El Implementador
**Propósito:** Escribir, modificar y refactorizar código.

**Características:**
- Implementa funcionalidades completas
- Sigue mejores prácticas automáticamente
- Aplica cambios de forma incremental
- Espera confirmación antes de modificar archivos

**Cuándo usar:**
- Implementar features nuevas
- Corregir bugs
- Refactorizar código existente
- Crear archivos y estructuras de proyecto

#### 🛠️ Advanced Mode - El Especialista con Superpoderes
**Propósito:** Desarrollo con acceso a herramientas externas avanzadas.

**Características:**
- **Todo lo de Code Mode** +
- **MCP (Model Context Protocol):** Integración con servicios externos
- **Browser:** Búsqueda web en tiempo real
- **Skills:** Capacidades extendidas personalizadas

**Cuándo usar:**
- Necesitas buscar información actualizada en la web
- Requieres integración con APIs externas vía MCP
- Tareas que necesitan capacidades más allá del código local

**Ejemplo de uso avanzado:**
```
"Busca en la web las últimas vulnerabilidades de seguridad
para Node.js 20.x y actualiza nuestras dependencias en package.json"
```

#### 🔀 Orchestrator Mode - El Director de Proyecto
**Propósito:** Coordinar tareas complejas delegando a modos especializados.

**Características:**
- Divide proyectos grandes en subtareas
- Delega cada subtarea al modo más apropiado
- Mantiene el contexto entre subtareas
- Coordina el flujo de trabajo completo
- Sintetiza resultados de múltiples modos

**Cuándo usar:**
- Proyectos que requieren múltiples fases (diseño + implementación + testing)
- Tareas que abarcan diferentes dominios de expertise
- Cuando necesitas un workflow automatizado complejo

**Ejemplo de flujo Orchestrator:**
```
Tarea: "Implementa un sistema completo de autenticación con OAuth"

Orchestrator divide en:
1. Plan Mode → Diseña la arquitectura de autenticación
2. Code Mode → Implementa los modelos y controladores
3. Advanced Mode → Busca las mejores librerías OAuth en la web
4. Code Mode → Integra la librería seleccionada
5. Ask Mode → Revisa la seguridad de la implementación
6. Code Mode → Aplica las mejoras de seguridad sugeridas
```

**Regla de oro:** Cambia de modo según lo que necesites hacer, no uses un solo modo para todo.

## 🚀 Ejercicio Práctico

### Escenario: Agregar Sistema de Carrito de Compras

Vamos a implementar un sistema de carrito de compras en nuestra API de e-commerce, pero usando **diferentes modos de Bob** para cada fase del desarrollo.

### Paso 1: Plan Mode - Diseñar la Solución

Primero, vamos a usar **Plan Mode** para diseñar la arquitectura de nuestro carrito de compras.

**1. Cambia a Plan Mode:**

Haz clic en el selector de modos de Bob ubicado en la parte superior derecha de la ventana y selecciona **📋 Plan Mode**.

![Activar Plan Mode](../assets/lab2-plan-mode.png)

**2. Abre el chat de Bob y pregunta:**

```
Necesito diseñar un sistema de carrito de compras para nuestra API de e-commerce.

Requisitos:
- Los usuarios deben poder agregar/eliminar productos
- Calcular el total con descuentos
- Persistir el carrito en la base de datos
- Validar stock antes de agregar

Por favor, diseña:
1. La estructura de datos del carrito
2. Los endpoints necesarios
3. El flujo de datos
4. Consideraciones de seguridad
5. Un diagrama de arquitectura
```

**🎯 Observa cómo Plan Mode:**
- No escribe código todavía
- Se enfoca en diseño y arquitectura
- Genera diagramas y flujos
- Considera edge cases y seguridad
- Propone múltiples alternativas

**💡 Resultado Esperado:**
Plan Mode te dará un plan detallado con:
- Estructura del modelo Cart
- Lista de endpoints (POST /cart/add, DELETE /cart/remove, etc.)
- Diagrama de flujo en Mermaid
- Consideraciones de seguridad (validación de stock, autenticación)

![Plan Mode Output](../assets/lab2-plan-output.png)

### Paso 2: Code Mode - Implementar la Solución

Ahora que tenemos el plan, vamos a implementarlo usando **Code Mode**.

**1. Cambia a Code Mode:**

Haz clic en el selector de modos de Bob ubicado en la parte superior derecha de la ventana y selecciona **💻 Code Mode**.

**2. Pídele a Bob que implemente el modelo:**

```
Basándote en el plan anterior, crea el modelo Cart en 
src/models/Cart.js con las siguientes características:

- Referencia al usuario
- Array de items (producto, cantidad, precio al momento de agregar)
- Métodos para calcular el total
- Validación de stock
- Timestamps
```

**🎯 Observa cómo Code Mode:**
- Escribe código completo y funcional
- Sigue las mejores prácticas
- Incluye validaciones
- Agrega comentarios útiles
- Espera tu confirmación antes de aplicar cambios

**3. Ahora pide el controlador:**

```
Crea el controlador CartController en src/controllers/cartController.js
con los siguientes métodos:

- addToCart: Agregar producto al carrito
- removeFromCart: Eliminar producto del carrito
- getCart: Obtener carrito del usuario
- clearCart: Vaciar el carrito
- updateQuantity: Actualizar cantidad de un producto
```

**4. Finalmente, las rutas:**

```
Agrega las rutas del carrito en src/routes/api.js:

POST /api/cart/add
DELETE /api/cart/remove/:productId
GET /api/cart
DELETE /api/cart/clear
PUT /api/cart/update/:productId

Todas las rutas deben requerir autenticación.
```

**💡 Tip:** Code Mode aplicará los cambios uno por uno. Revisa cada cambio antes de confirmar.

![Code Mode Implementation](../assets/lab2-code-implementation.png)

### Paso 3: Ask Mode - Entender el Código

Ahora que tenemos el código implementado, vamos a usar **Ask Mode** para entender mejor cómo funciona.

**1. Cambia a Ask Mode:**

Haz clic en el selector de modos de Bob ubicado en la parte superior derecha de la ventana y selecciona **❓ Ask Mode**.

**2. Haz preguntas sobre el código:**

```
Explícame cómo funciona el método calculateTotal() en el modelo Cart.

¿Qué validaciones de seguridad tiene el controlador addToCart?

¿Cómo se maneja la concurrencia cuando dos usuarios intentan
comprar el último producto en stock?
```

**🎯 Observa cómo Ask Mode:**
- Analiza el código sin modificarlo
- Explica la lógica y el flujo de datos
- Identifica posibles problemas
- Sugiere mejoras sin implementarlas
- Responde preguntas específicas sobre el código

**💡 Resultado Esperado:**
Ask Mode te dará explicaciones detalladas como:

```
El método calculateTotal() funciona así:
1. Itera sobre cada item en el carrito
2. Multiplica quantity × price para cada item
3. Aplica descuentos si existen
4. Suma todo para obtener el total final

Validaciones de seguridad en addToCart:
✅ Verifica que el usuario esté autenticado
✅ Valida que el productId sea válido
✅ Comprueba stock disponible
⚠️ FALTA: Validar que el producto existe
⚠️ FALTA: Limitar cantidad máxima por producto
```

**3. Mejora el código basándote en las sugerencias:**

Cambia de vuelta a Code Mode y pídele que aplique las mejoras:

```
Basándote en el análisis de Ask Mode, agrega las validaciones
faltantes en el controlador addToCart:
- Validar que el producto existe
- Limitar cantidad máxima a 10 unidades por producto
```

## 🎯 Lo Que Acabas de Experimentar

### El Poder de los Modos Especializados

Acabas de usar 3 modos diferentes para una sola tarea:

**1. Plan Mode (📋) - El Arquitecto**
- Diseñó la solución ANTES de escribir código
- Consideró edge cases y seguridad
- Generó diagramas de arquitectura
- **Resultado:** Plan claro y estructurado

**2. Code Mode (💻) - El Implementador**
- Escribió código funcional y limpio
- Siguió el plan establecido
- Aplicó mejores prácticas automáticamente
- **Resultado:** Código listo para producción

**3. Ask Mode (❓) - El Analista**
- Analizó el código sin modificarlo
- Explicó la lógica y flujo de datos
- Identificó mejoras potenciales
- **Resultado:** Mejor comprensión del código

### ¿Por Qué Esto es Diferente?

**Flujo tradicional (sin modos):**
```
Tú piensas → Escribes código → Revisas manualmente → Corriges
```

**Flujo con Bob (con modos):**
```
Plan Mode diseña → Code Mode implementa → Ask Mode analiza → Code Mode mejora → Listo
```

**Ventaja:** Cada modo está optimizado para su tarea específica, como tener un equipo de expertos trabajando contigo.

---

## ✅ Checklist de Completitud del Lab 2

Verifica que completaste todos los pasos:

- [ ] Usaste Plan Mode para diseñar el carrito de compras
- [ ] Cambiaste a Code Mode para implementar
- [ ] Aplicaste los cambios y verificaste que funcionan
- [ ] Usaste Ask Mode para entender el código
- [ ] Aplicaste mejoras basadas en el análisis
- [ ] Entendiste cuándo usar cada modo

**Si completaste todo:** ¡Excelente! Ahora dominas el flujo de trabajo con modos.
**Si falta algo:** Regresa y completa los pasos faltantes antes de continuar.

---

## 🛒 Ejercicio Práctico: Sistema de Carrito de Compras

### 📋 Archivos Base Incluidos

El directorio `ejercicio-carrito/` contiene archivos base con TODOs para que los completes con ayuda de Bob:

```
ejercicio-carrito/
├── models/
│   └── Cart.js              # Modelo base con TODOs
├── controllers/
│   └── cartController.js    # Controlador base con TODOs
└── routes/
    └── api.js               # Rutas base con TODOs
```

### ✅ Checklist de Implementación

#### Modelo (Cart.js)
- [ ] Schema con userId (referencia a User)
- [ ] Array de items con productId, quantity, price
- [ ] Timestamps (createdAt, updatedAt)
- [ ] Método calculateTotal()
- [ ] Método addItem()
- [ ] Método removeItem()
- [ ] Método updateQuantity()
- [ ] Método clear()

#### Controlador (cartController.js)
- [ ] addToCart con validación de producto existente
- [ ] addToCart con validación de stock
- [ ] removeFromCart funcionando
- [ ] getCart con populate de productos
- [ ] clearCart funcionando
- [ ] updateQuantity con validación de stock
- [ ] Manejo de errores en todos los métodos

#### Rutas (api.js)
- [ ] POST /api/cart/add implementada
- [ ] DELETE /api/cart/remove/:productId implementada
- [ ] GET /api/cart implementada
- [ ] DELETE /api/cart/clear implementada
- [ ] PUT /api/cart/update/:productId implementada
- [ ] Middleware de autenticación en todas las rutas

#### Seguridad y Calidad
- [ ] Validación de entrada en todos los endpoints
- [ ] Manejo apropiado de errores
- [ ] Sin vulnerabilidades de inyección
- [ ] Código analizado con Ask Mode
- [ ] Mejoras sugeridas aplicadas

### 💡 Tips para el Ejercicio

- **No te saltes Plan Mode:** Diseñar antes de implementar ahorra tiempo
- **Revisa cada cambio:** Code Mode te mostrará los cambios antes de aplicarlos
- **Usa Ask Mode para entender:** Antes de modificar código complejo, pregunta cómo funciona
- **Itera entre modos:** Plan → Code → Ask → Code es un flujo natural

---

## 🎓 Ejercicios Desafío (Opcional)

Si terminas antes de tiempo, intenta estos desafíos que te ayudarán a dominar los modos más avanzados:

### Desafío 1: Workflow Completo con 3 Modos
**Objetivo:** Implementar un sistema de wishlist (lista de deseos)

```
Flujo de trabajo:
1. Plan Mode: Diseña la arquitectura completa
   - Modelo de datos
   - Endpoints necesarios
   - Relaciones con User y Product

2. Code Mode: Implementa el código
   - Modelo Wishlist
   - Controlador wishlistController
   - Rutas de la API

3. Ask Mode: Analiza y sugiere mejoras
   - Revisa la seguridad
   - Identifica optimizaciones

4. Code Mode: Aplica las mejoras sugeridas
```

### Desafío 2: Refactoring con Modos
**Objetivo:** Mejorar la seguridad del código existente

```
Flujo de trabajo:
1. Ask Mode: Analiza el código de authController.js
   - Identifica vulnerabilidades
   - Sugiere mejoras de seguridad

2. Plan Mode: Diseña un refactoring completo
   - Propón nueva arquitectura más segura
   - Considera mejores prácticas

3. Code Mode: Implementa las mejoras
   - Aplica cambios de seguridad
   - Refactoriza el código

4. Ask Mode: Verifica que todo esté correcto
   - Confirma que se corrigieron las vulnerabilidades
```

### Desafío 3: Documentación Multi-Modo
**Objetivo:** Crear documentación completa del proyecto

```
Flujo de trabajo:
1. Ask Mode: Analiza toda la API
   - Entiende cada endpoint
   - Identifica funcionalidades

2. Plan Mode: Diseña la estructura de documentación
   - Organización del README
   - Secciones necesarias
   - Ejemplos a incluir

3. Code Mode: Genera el README.md y JSDoc
   - Crea documentación completa
   - Agrega comentarios JSDoc
```

### 🛠️ Desafío 4: Uso de Advanced Mode (Avanzado)
**Objetivo:** Explorar capacidades extendidas con herramientas externas

**Escenario:** Necesitas implementar un sistema de notificaciones que use las mejores prácticas actuales.

```
Tarea para Advanced Mode:
"Busca en la web las mejores prácticas para implementar
un sistema de notificaciones en tiempo real con Node.js en 2026.
Luego, implementa un servicio de notificaciones siguiendo
esas mejores prácticas, incluyendo:
- WebSockets o Server-Sent Events
- Persistencia de notificaciones
- Sistema de prioridades
- Notificaciones push"
```

**¿Por qué usar Advanced Mode aquí?**
- Necesitas información actualizada de la web (Browser)
- Podrías integrar servicios externos vía MCP
- Requieres implementar código basado en investigación actual

**Flujo esperado:**
1. Advanced Mode busca información en la web
2. Advanced Mode analiza las mejores opciones
3. Advanced Mode implementa la solución
4. Ask Mode revisa la implementación

### 🔀 Desafío 5: Orchestrator Mode (Experto)
**Objetivo:** Coordinar un proyecto completo usando múltiples modos

**Escenario:** Implementar un sistema completo de autenticación con OAuth 2.0

```
Tarea para Orchestrator Mode:
"Implementa un sistema completo de autenticación OAuth 2.0
para nuestra API, incluyendo:
- Registro e inicio de sesión tradicional
- Autenticación con Google y GitHub
- Refresh tokens
- Rate limiting
- Documentación completa"
```

**¿Cómo funcionaría Orchestrator?**

Orchestrator dividiría la tarea en subtareas y delegaría:

```
Subtarea 1 → Plan Mode:
"Diseña la arquitectura completa del sistema de autenticación OAuth 2.0"

Subtarea 2 → Advanced Mode:
"Busca las mejores librerías de OAuth para Node.js y compara
passport.js vs otras alternativas"

Subtarea 3 → Code Mode:
"Implementa el modelo User con campos para OAuth (googleId, githubId, etc.)"

Subtarea 4 → Code Mode:
"Implementa los controladores de autenticación con la librería seleccionada"

Subtarea 5 → Code Mode:
"Implementa el sistema de refresh tokens"

Subtarea 6 → Ask Mode:
"Analiza la seguridad de la implementación OAuth y sugiere mejoras"

Subtarea 7 → Code Mode:
"Aplica las mejoras de seguridad sugeridas"

Subtarea 8 → Code Mode:
"Implementa rate limiting en los endpoints de autenticación"

Subtarea 9 → Plan Mode:
"Diseña la estructura de documentación para el sistema OAuth"

Subtarea 10 → Code Mode:
"Genera la documentación completa con ejemplos de uso"
```

**Resultado final:** Un sistema completo implementado con la coordinación de múltiples modos especializados.

### 💡 Tips para los Desafíos Avanzados

**Para Advanced Mode:**
- Usa cuando necesites información externa o actualizada
- Aprovecha el Browser para investigar mejores prácticas
- Considera MCP para integraciones con servicios externos
- Es como Code Mode pero con superpoderes

**Para Orchestrator Mode:**
- Úsalo para proyectos que requieren múltiples fases
- Deja que Orchestrator decida qué modo usar para cada subtarea
- Confía en su capacidad de mantener contexto entre subtareas
- Es ideal para proyectos grandes y complejos
- No necesitas cambiar de modo manualmente, Orchestrator lo hace por ti

**Diferencia clave:**
- **Advanced Mode:** Tú trabajas directamente con herramientas avanzadas
- **Orchestrator Mode:** Delega el trabajo a otros modos automáticamente

## 🎯 Puntos Clave para Recordar

1. **Cada modo tiene un propósito específico:** No uses Code Mode para planificar ni Plan Mode para implementar
2. **Cambia de modo según la tarea:** Es rápido y mejora significativamente la calidad del resultado
3. **Los modos mantienen contexto:** Puedes referenciar conversaciones anteriores entre modos
4. **Code Mode espera confirmación:** Siempre revisa los cambios antes de aplicarlos
5. **Ask Mode es tu consultor:** Úsalo para entender código antes de modificarlo
6. **Advanced Mode para tareas complejas:** Cuando necesites herramientas externas (Browser, MCP, Skills)
7. **Orchestrator para proyectos grandes:** Deja que coordine automáticamente múltiples modos

## 💡 Mejores Prácticas

### ✅ DO (Hacer)
- **Usa Plan Mode antes de escribir código complejo** - Diseñar primero ahorra tiempo
- **Usa Ask Mode para entender código existente** - Antes de modificar, entiende
- **Cambia de modo cuando cambies de tipo de tarea** - Cada modo está optimizado
- **Lee las sugerencias de cada modo cuidadosamente** - Contienen insights valiosos
- **Usa Advanced Mode cuando necesites información externa** - Browser y MCP son poderosos
- **Usa Orchestrator para proyectos multi-fase** - Deja que coordine el workflow
- **Itera entre modos** - Plan → Code → Ask → Code es un flujo natural

### ❌ DON'T (No Hacer)
- **No uses Code Mode para hacer preguntas de análisis** - Usa Ask Mode
- **No ignores las sugerencias de Ask Mode** - Suelen identificar problemas importantes
- **No implementes sin planificar primero** - Usa Plan Mode para proyectos complejos
- **No uses un solo modo para todo** - Aprovecha la especialización de cada modo
- **No uses Advanced Mode si Code Mode es suficiente** - Usa la herramienta adecuada
- **No intentes coordinar manualmente lo que Orchestrator puede hacer** - Delega tareas complejas

## 🔄 Comparación: Cuándo Usar Cada Modo

| Situación | Modo Recomendado | Por Qué |
|-----------|------------------|---------|
| "¿Cómo funciona este código?" | ❓ Ask | Análisis sin modificación |
| "Diseña un sistema de pagos" | 📋 Plan | Arquitectura y diseño |
| "Implementa el modelo User" | 💻 Code | Escritura de código |
| "Busca mejores prácticas en la web" | 🛠️ Advanced | Necesita Browser |
| "Implementa OAuth completo" | 🔀 Orchestrator | Proyecto multi-fase |
| "Integra con API externa" | 🛠️ Advanced | Necesita MCP |
| "Refactoriza este módulo" | 💻 Code | Modificación de código |
| "Analiza vulnerabilidades" | ❓ Ask | Análisis de seguridad |
| "Crea documentación completa" | 🔀 Orchestrator | Requiere múltiples modos |

## 🔄 Próximos Pasos

¡Excelente trabajo! Ahora dominas los modos principales de Bob y entiendes por qué son únicos.

**Continúa con:** [LAB 3: Bob el Guardián - Seguridad](../lab-3-seguridad/README.md)

En el siguiente laboratorio, aprenderás a usar Bob para detectar y corregir vulnerabilidades de seguridad.

## 📚 Recursos Adicionales

- [Documentación de Modos](https://bob.ibm.com/docs/modes)
- [Guía de Mejores Prácticas](https://bob.ibm.com/docs/best-practices)
- [Video: Workflow con Modos](https://bob.ibm.com/videos/modes-workflow)
- [Cheat Sheet de Modos](https://bob.ibm.com/docs/modes-cheatsheet.pdf)

## 💬 ¿Preguntas?

- Pregúntale a Bob: "Explícame más sobre los modos"
- [FAQ de Modos](https://bob.ibm.com/docs/faq/modes)
- [Discord - Canal #modes](https://discord.gg/bob-ai)

---

<div align="center">
  <p><strong>⏱️ Tiempo estimado completado: 12 minutos</strong></p>
  <p>Continúa con el <a href="../lab-3-seguridad/README.md">LAB 3 →</a></p>
</div>