# 🔍 LAB 1: Conociendo a Bob - Ask Mode

![Ask Mode Banner](../assets/lab1-ask-mode.png)

**Duración:** 8 minutos  
**Dificultad:** ⭐ Principiante  
**Modo de Bob:** Ask Mode (❓)

## 🎯 Objetivos de Aprendizaje

Al finalizar este laboratorio, serás capaz de:
- ✅ Activar y usar el modo Ask de Bob
- ✅ Analizar la arquitectura de un proyecto
- ✅ Hacer preguntas inteligentes sobre código
- ✅ Generar documentación automática
- ✅ Entender cómo Bob mantiene contexto

## 🤔 ¿Qué es Ask Mode?

Ask Mode es el modo de Bob especializado en **análisis y comprensión de código**. A diferencia de otros asistentes de IA que solo responden preguntas, Bob en Ask Mode:

- 🔍 **Analiza múltiples archivos simultáneamente**
- 🧠 **Mantiene contexto de toda la conversación**
- 📊 **Genera visualizaciones y diagramas**
- 📝 **Crea documentación estructurada**
- 🎯 **Hace preguntas de seguimiento inteligentes**

### 💡 Casos de Uso Reales

- **Onboarding de nuevos desarrolladores:** "Explícame cómo funciona el sistema de autenticación"
- **Code Review:** "¿Qué patrones de diseño se usan en este módulo?"
- **Refactoring:** "¿Dónde se usa esta función y cuál es su impacto?"
- **Documentación:** "Genera un README para este microservicio"

## 🚀 Ejercicio Práctico

### Paso 1: Preparar el Proyecto de Ejemplo

Vamos a analizar una aplicación de e-commerce simple. El código ya está incluido en este laboratorio.

```bash
# Verifica que estás en el directorio correcto
cd lab-1-ask-mode
ls -la
```

Deberías ver:
```
├── README.md (este archivo)
├── src/
│   ├── app.js
│   ├── models/
│   │   ├── User.js
│   │   └── Product.js
│   ├── controllers/
│   │   ├── authController.js
│   │   └── productController.js
│   └── routes/
│       └── api.js
└── package.json
```

### Paso 2: Activar Ask Mode

1. **Abre la paleta de comandos:**
   - Mac: `Cmd + Shift + P`
   - Windows/Linux: `Ctrl + Shift + P`

2. **Escribe:** `Bob: Switch Mode`

3. **Selecciona:** `❓ Ask Mode`

![Activar Ask Mode](../assets/lab1-activate-ask.png)

4. **Verifica que estás en Ask Mode:**
   - Mira la esquina inferior derecha de VS Code
   - Deberías ver: `❓ Ask`

### Paso 3: Primera Pregunta - Análisis de Arquitectura

Ahora vamos a pedirle a Bob que analice la arquitectura del proyecto.

**Abre el chat de Bob:**
- Mac: `Cmd + Shift + I`
- Windows/Linux: `Ctrl + Shift + I`

**Escribe esta pregunta:**

```
Analiza la arquitectura de este proyecto de e-commerce. 
Explícame:
1. ¿Qué patrón arquitectónico se está usando?
2. ¿Cuáles son los componentes principales?
3. ¿Cómo fluyen los datos entre capas?
```

**🎯 Observa cómo Bob:**
- Lee automáticamente los archivos relevantes
- Identifica el patrón MVC (Model-View-Controller)
- Explica las relaciones entre componentes
- Sugiere mejoras potenciales

![Bob analizando arquitectura](../assets/lab1-architecture-analysis.png)

### Paso 4: Análisis Profundo de Código

Ahora vamos a profundizar en un componente específico.

**Pregunta a Bob:**

```
Analiza el archivo authController.js y explícame:
1. ¿Qué vulnerabilidades de seguridad tiene?
2. ¿Qué mejores prácticas no se están siguiendo?
3. ¿Cómo podría mejorarse el manejo de errores?
```

**💡 Tip:** Bob puede leer hasta 5 archivos simultáneamente. Si necesitas contexto adicional, puedes decir: "Lee también User.js y api.js"

### Paso 5: Generar Documentación

Una de las capacidades más poderosas de Ask Mode es generar documentación.

**Pregunta a Bob:**

```
Genera un README.md completo para este proyecto que incluya:
1. Descripción del proyecto
2. Arquitectura y componentes
3. Instrucciones de instalación
4. Endpoints de la API con ejemplos
5. Diagrama de flujo de autenticación
```

**🎯 Observa cómo Bob:**
- Crea documentación estructurada
- Incluye ejemplos de código
- Genera diagramas en Mermaid
- Mantiene un tono profesional

![Documentación generada](../assets/lab1-documentation.png)

### Paso 6: Preguntas de Seguimiento

Bob mantiene el contexto de toda la conversación. Prueba hacer preguntas de seguimiento:

**Ejemplos:**

```
¿Dónde se validan los datos de entrada del usuario?
```

```
¿Qué pasa si un usuario intenta acceder a un producto que no existe?
```

```
¿Cómo se manejan las sesiones de usuario?
```

**💡 Nota:** Bob recordará todo lo que ha analizado en esta conversación.

## 🎓 Ejercicio Desafío (Opcional)

Si terminas antes de tiempo, intenta estos desafíos:

### Desafío 1: Análisis de Dependencias
```
Analiza el package.json y dime:
1. ¿Qué dependencias tienen vulnerabilidades conocidas?
2. ¿Hay dependencias obsoletas?
3. ¿Qué alternativas más modernas existen?
```

### Desafío 2: Refactoring Sugerido
```
Sugiere un plan de refactoring para mejorar:
1. La separación de responsabilidades
2. La testabilidad del código
3. El manejo de errores
```

### Desafío 3: Diagrama de Secuencia
```
Genera un diagrama de secuencia en Mermaid que muestre 
el flujo completo de una petición de login desde que 
llega al servidor hasta que se devuelve el token JWT.
```

## 📊 Comparación con la Competencia

| Característica | Bob Ask Mode | GitHub Copilot Chat | Cursor Chat | Claude Code |
|----------------|--------------|---------------------|-------------|-------------|
| **Análisis multi-archivo** | ✅ Hasta 5 archivos | ⚠️ 1-2 archivos | ⚠️ 2-3 archivos | ✅ Múltiples |
| **Contexto persistente** | ✅ Toda la sesión | ❌ Limitado | ⚠️ Parcial | ✅ Bueno |
| **Generación de diagramas** | ✅ Mermaid nativo | ❌ | ⚠️ Limitado | ⚠️ Limitado |
| **Documentación estructurada** | ✅ Excelente | ⚠️ Básico | ⚠️ Básico | ✅ Bueno |
| **Preguntas de seguimiento** | ✅ Inteligentes | ⚠️ Básicas | ⚠️ Básicas | ✅ Buenas |

## 🎯 Puntos Clave para Recordar

1. **Ask Mode es para análisis, no para edición:** Si necesitas modificar código, cambia a Code Mode
2. **Lee múltiples archivos:** Aprovecha la capacidad de leer hasta 5 archivos simultáneamente
3. **Sé específico:** Cuanto más específica sea tu pregunta, mejor será la respuesta
4. **Usa el contexto:** Bob recuerda toda la conversación, aprovéchalo
5. **Pide visualizaciones:** Bob puede generar diagramas Mermaid automáticamente

## 🔄 Próximos Pasos

¡Excelente trabajo! Has completado el LAB 1. Ahora sabes cómo usar Ask Mode para analizar y entender código.

**Continúa con:** [LAB 2: El Poder de los Modos](../lab-2-modos-existentes/README.md)

En el siguiente laboratorio, aprenderás a usar los diferentes modos de Bob y cómo cambiar entre ellos según la tarea.

## 📚 Recursos Adicionales

- [Documentación de Ask Mode](https://bob.ibm.com/docs/modes/ask)
- [Mejores Prácticas para Preguntas](https://bob.ibm.com/docs/best-practices/asking)
- [Ejemplos de Diagramas Mermaid](https://bob.ibm.com/docs/examples/diagrams)

## 💬 ¿Preguntas?

Si tienes dudas sobre este laboratorio:
- Pregúntale a Bob: "Explícame más sobre Ask Mode"
- Consulta la [FAQ de Ask Mode](https://bob.ibm.com/docs/faq/ask-mode)
- Únete a nuestro [Discord](https://discord.gg/bob-ai)

---

<div align="center">
  <p><strong>⏱️ Tiempo estimado completado: 8 minutos</strong></p>
  <p>Continúa con el <a href="../lab-2-modos-existentes/README.md">LAB 2 →</a></p>
</div>