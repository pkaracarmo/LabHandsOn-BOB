# 🎭 LAB 2: El Poder de los Modos

![Modos Banner](../assets/lab2-modos.png)

**Duración:** 12 minutos  
**Dificultad:** ⭐⭐ Intermedio  
**Modos de Bob:** Code (💻), Plan (📋), Code Reviewer (👁️)

## 🎯 Objetivos de Aprendizaje

Al finalizar este laboratorio, serás capaz de:
- ✅ Entender qué son los modos de Bob y por qué son únicos
- ✅ Cambiar entre diferentes modos según la tarea
- ✅ Usar Code Mode para implementar funcionalidades
- ✅ Usar Plan Mode para diseñar soluciones
- ✅ Usar Code Reviewer para revisar código
- ✅ Comparar Bob con otras herramientas de IA

## 🤔 ¿Qué son los Modos de Bob?

Los **modos** son "personalidades especializadas" de Bob, cada una optimizada para un tipo específico de tarea. Es como tener múltiples expertos en tu equipo:

| Modo | Icono | Especialidad | Cuándo Usarlo |
|------|-------|--------------|---------------|
| **Code** | 💻 | Escribir y modificar código | Implementar features, refactorizar |
| **Plan** | 📋 | Diseño y arquitectura | Planificar soluciones, diseñar sistemas |
| **Ask** | ❓ | Análisis y comprensión | Entender código, documentar |
| **Code Reviewer** | 👁️ | Revisión de código | Code reviews, detectar problemas |
| **Advance** | 🚀 | Tareas complejas con MCP | Integraciones, automatizaciones |

### 🏆 ¿Por Qué Esto es Único?

**Ninguna otra herramienta de IA tiene esto:**
- ❌ **GitHub Copilot:** Un solo modo, siempre sugiere código
- ❌ **Cursor:** Modo chat genérico, sin especialización
- ❌ **Claude Code:** Buen contexto pero sin modos especializados
- ✅ **Bob:** Múltiples modos especializados + personalizables

## 🚀 Ejercicio Práctico

### Escenario: Agregar Sistema de Carrito de Compras

Vamos a implementar un sistema de carrito de compras en nuestra API de e-commerce, pero usando **diferentes modos de Bob** para cada fase del desarrollo.

### Paso 1: Plan Mode - Diseñar la Solución

Primero, vamos a usar **Plan Mode** para diseñar la arquitectura de nuestro carrito de compras.

**1. Cambia a Plan Mode:**
```
Cmd/Ctrl + Shift + P → Bob: Switch Mode → 📋 Plan Mode
```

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
```
Cmd/Ctrl + Shift + P → Bob: Switch Mode → 💻 Code Mode
```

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

### Paso 3: Code Reviewer - Revisar el Código

Ahora que tenemos el código implementado, vamos a usar **Code Reviewer Mode** para revisarlo.

**1. Cambia a Code Reviewer Mode:**
```
Cmd/Ctrl + Shift + P → Bob: Switch Mode → 👁️ Code Reviewer
```

**2. Pide una revisión completa:**

```
Revisa el código del carrito de compras que acabamos de implementar.

Analiza:
1. Seguridad (validaciones, autenticación, inyección)
2. Performance (queries N+1, índices)
3. Manejo de errores
4. Mejores prácticas
5. Posibles bugs

Archivos a revisar:
- src/models/Cart.js
- src/controllers/cartController.js
- src/routes/api.js (sección del carrito)
```

**🎯 Observa cómo Code Reviewer:**
- Identifica vulnerabilidades de seguridad
- Detecta problemas de performance
- Sugiere mejoras específicas
- Explica el "por qué" de cada sugerencia
- Prioriza los problemas (crítico, alto, medio, bajo)

**💡 Resultado Esperado:**
Code Reviewer te dará un reporte detallado como:

```
🔴 CRÍTICO:
- No se valida que el producto existe antes de agregarlo al carrito
- Falta validación de stock disponible

🟡 ALTO:
- Query N+1 al obtener productos del carrito
- No hay límite de items en el carrito

🟢 MEDIO:
- Falta manejo de errores específicos
- Los mensajes de error exponen información interna
```

![Code Review Output](../assets/lab2-review-output.png)

**3. Aplica las correcciones:**

Cambia de vuelta a Code Mode y pídele que aplique las correcciones:

```
Aplica las correcciones sugeridas por el Code Reviewer,
especialmente las de prioridad CRÍTICA y ALTA.
```

### Paso 4: Comparación con la Competencia

Ahora que has usado los modos de Bob, vamos a comparar con otras herramientas.

**Pregunta a Bob (en Ask Mode):**

```
Compara cómo habríamos hecho esta misma tarea 
(diseñar, implementar y revisar el carrito de compras) 
usando GitHub Copilot, Cursor y Claude Code.

¿Cuáles son las ventajas de usar los modos de Bob?
```

## 📊 Comparación Detallada

| Tarea | Bob (Modos) | GitHub Copilot | Cursor | Claude Code |
|-------|-------------|----------------|--------|-------------|
| **Diseño/Planificación** | ✅ Plan Mode especializado | ❌ No disponible | ⚠️ Chat genérico | ⚠️ Puede hacerlo pero sin especialización |
| **Implementación** | ✅ Code Mode con confirmación | ✅ Autocompletado | ✅ Chat + edición | ✅ Bueno |
| **Code Review** | ✅ Reviewer Mode especializado | ❌ No disponible | ⚠️ Limitado | ⚠️ Puede hacerlo |
| **Cambio de Contexto** | ✅ Instantáneo entre modos | ❌ N/A | ⚠️ Manual | ⚠️ Manual |
| **Especialización** | ✅ Cada modo optimizado | ❌ Genérico | ❌ Genérico | ⚠️ Parcial |

## 🎓 Ejercicio Desafío (Opcional)

Si terminas antes de tiempo, intenta estos desafíos:

### Desafío 1: Workflow Completo
```
Usa los 3 modos (Plan → Code → Reviewer) para implementar
un sistema de wishlist (lista de deseos):

1. Plan Mode: Diseña la arquitectura
2. Code Mode: Implementa el código
3. Reviewer: Revisa y mejora
```

### Desafío 2: Refactoring con Modos
```
1. Ask Mode: Analiza el código de authController.js
2. Plan Mode: Diseña un refactoring para mejorar la seguridad
3. Code Mode: Implementa las mejoras
4. Reviewer: Verifica que todo esté correcto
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
5. **Reviewer Mode es tu segundo par de ojos:** Úsalo siempre antes de hacer commit

## 💡 Mejores Prácticas

### ✅ DO (Hacer)
- Usa Plan Mode antes de escribir código complejo
- Usa Code Reviewer antes de cada commit
- Cambia de modo cuando cambies de tipo de tarea
- Lee las sugerencias de cada modo cuidadosamente

### ❌ DON'T (No Hacer)
- No uses Code Mode para hacer preguntas de análisis
- No ignores las sugerencias de Code Reviewer
- No implementes sin planificar primero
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