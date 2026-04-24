# 🎭 LAB 2: El Poder de los Modos

> **📖 IMPORTANTE:** Para una mejor experiencia de lectura, activa el **Markdown Preview**:
> - Presiona `Cmd + Shift + V` (Mac) o `Ctrl + Shift + V` (Windows/Linux)
> - O haz clic derecho en este archivo y selecciona "Open Preview"
> - Esto te permitirá ver las imágenes, diagramas y formato correctamente

![Modos Banner](../assets/lab2-modos.png)

**Duración:** 12 minutos  
**Dificultad:** ⭐⭐ Intermedio  
**Modos de Bob:** Code (💻), Plan (📋), Ask (❓)

## 🎯 Objetivos de Aprendizaje

Al finalizar este laboratorio, serás capaz de:
- ✅ Entender qué son los modos de Bob y por qué son únicos
- ✅ Cambiar entre diferentes modos según la tarea
- ✅ Usar Code Mode para implementar funcionalidades
- ✅ Usar Plan Mode para diseñar soluciones
- ✅ Usar Ask Mode para entender código existente
- ✅ Comparar Bob con otras herramientas de IA

## 🎭 Los Modos de Bob - Tu Equipo de Expertos

Imagina que Bob es como tener 5 expertos diferentes en tu equipo:

```mermaid
graph LR
    A[Tu Tarea] --> B{¿Qué necesitas?}
    B -->|Entender código| C[❓ Ask Mode]
    B -->|Diseñar solución| D[📋 Plan Mode]
    B -->|Escribir código| E[💻 Code Mode]
    B -->|Delegar tareas| F[🎯 Orchestrator]
    B -->|Herramientas externas| G[🚀 Advance Mode]
```

| Modo | Cuándo Usarlo | Ejemplo |
|------|---------------|---------|
| ❓ **Ask** | Necesitas entender algo | "¿Cómo funciona este módulo?" |
| 📋 **Plan** | Necesitas diseñar | "Diseña un sistema de pagos" |
| 💻 **Code** | Necesitas implementar | "Crea el modelo User" |
| 🎯 **Orchestrator** | Tareas complejas multi-paso | "Implementa todo el sistema de pagos" |
| 🚀 **Advance** | Necesitas herramientas externas | "Busca precios en la web" |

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

## 🎓 Ejercicio Desafío (Opcional)

Si terminas antes de tiempo, intenta estos desafíos:

### Desafío 1: Workflow Completo
```
Usa los 3 modos (Plan → Code → Ask) para implementar
un sistema de wishlist (lista de deseos):

1. Plan Mode: Diseña la arquitectura
2. Code Mode: Implementa el código
3. Ask Mode: Analiza y sugiere mejoras
4. Code Mode: Aplica las mejoras
```

### Desafío 2: Refactoring con Modos
```
1. Ask Mode: Analiza el código de authController.js
2. Plan Mode: Diseña un refactoring para mejorar la seguridad
3. Code Mode: Implementa las mejoras
4. Ask Mode: Verifica que todo esté correcto
```

### Desafío 3: Documentación Multi-Modo
```
1. Ask Mode: Analiza toda la API
2. Plan Mode: Diseña la estructura de documentación
3. Code Mode: Genera el README.md y JSDoc
```

## 🎯 Puntos Clave para Recordar

1. **Cada modo tiene un propósito:** No uses Code Mode para planificar ni Plan Mode para implementar
2. **Cambia de modo según la tarea:** Es rápido y mejora la calidad del resultado
3. **Los modos mantienen contexto:** Puedes referenciar conversaciones anteriores
4. **Code Mode espera confirmación:** Revisa los cambios antes de aplicarlos
5. **Ask Mode es tu consultor:** Úsalo para entender código antes de modificarlo

## 💡 Mejores Prácticas

### ✅ DO (Hacer)
- Usa Plan Mode antes de escribir código complejo
- Usa Ask Mode para entender código existente
- Cambia de modo cuando cambies de tipo de tarea
- Lee las sugerencias de cada modo cuidadosamente

### ❌ DON'T (No Hacer)
- No uses Code Mode para hacer preguntas de análisis (usa Ask Mode)
- No ignores las sugerencias de Ask Mode
- No implementes sin planificar primero (usa Plan Mode)
- No uses un solo modo para todo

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