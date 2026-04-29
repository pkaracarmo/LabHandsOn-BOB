# 🚀 LAB 4: Crea tu Propio IBM Bob - Modo Personalizado

> **📖 IMPORTANTE:** Para una mejor experiencia de lectura, activa el **Markdown Preview**:
> - Presiona `Cmd + Shift + V` (Mac) o `Ctrl + Shift + V` (Windows/Linux)
> - O haz clic derecho en este archivo y selecciona "Open Preview"
> - Esto te permitirá ver las imágenes, diagramas y formato correctamente

![Custom Mode Banner](../assets/lab4_bob.png)

**Duración:** 12 minutos  
**Dificultad:** ⭐⭐⭐ Avanzado  
**Objetivo:** Crear el modo "Pricing Comparison Expert"

## 🎯 Objetivos de Aprendizaje

Al finalizar este laboratorio, serás capaz de:
- ✅ Entender la estructura de un modo personalizado
- ✅ Crear tu propio modo especializado desde cero
- ✅ Configurar capacidades y permisos del modo
- ✅ Probar y validar tu modo personalizado
- ✅ Publicar tu modo en el marketplace (opcional)

## 🎯 Antes de Empezar

### ¿Qué Vamos a Hacer?

En este lab crearás tu primer modo personalizado de IBM Bob. Piensa en ello como "entrenar" a IBM Bob para ser un experto en algo específico.

**Analogía:** Es como contratar un consultor especializado:
- Un consultor genérico sabe un poco de todo
- Un consultor especializado es experto en UN tema específico
- **Tu modo personalizado = Consultor especializado**

### Lo Que Necesitas Saber

**No te preocupes si:**
- ❌ Nunca has creado un modo antes
- ❌ No conoces YAML en profundidad
- ❌ No sabes qué poner en cada sección

**IBM Bob te guiará paso a paso** y usaremos una plantilla lista para modificar.

### Resultado Final

Al terminar este lab, tendrás:
1. ✅ Un modo personalizado funcionando
2. ✅ Entendimiento de cómo crear más modos
3. ✅ Capacidad de adaptar IBM Bob a tus necesidades específicas

---

## 🤔 ¿Qué son los Modos Personalizados?

Los **modos personalizados** te permiten crear "versiones especializadas" de IBM Bob para tareas específicas de tu organización.

### 💡 Casos de Uso Reales

| Industria | Modo Personalizado | Beneficio |
|-----------|-------------------|-----------|
| **Fintech** | Compliance Checker | Valida código contra PCI-DSS, SOC2 |
| **Healthcare** | HIPAA Validator | Asegura cumplimiento HIPAA |
| **E-commerce** | Pricing Analyst | Compara precios con competencia |
| **DevOps** | Infrastructure Auditor | Revisa IaC contra best practices |
| **Legal** | Contract Reviewer | Analiza contratos y términos |

---

## 📋 Anatomía de un Modo Personalizado (Completa)

Un modo personalizado tiene múltiples campos que definen su comportamiento y capacidades:

```yaml
customModes:
  - slug: nombre-del-modo              # 1️⃣ ID único (lowercase, números, guiones)
    name: Nombre Visible               # 2️⃣ Lo que ves en la UI
    description: Breve descripción     # 3️⃣ Descripción corta del modo
    scope: project                     # 4️⃣ Alcance: 'project' o 'global'
    
    roleDefinition: |                  # 5️⃣ EL CEREBRO (más importante)
      Aquí defines QUÉ sabe hacer el modo
      y CÓMO debe comportarse
    
    whenToUse: |                       # 6️⃣ Guía para cuándo usar (opcional)
      Orientación para IBM Bob sobre cuándo
      este modo debe ser usado
    
    customInstructions: |              # 7️⃣ Instrucciones específicas (opcional)
      Instrucciones adicionales para
      el comportamiento del modo
    
    groups:                            # 8️⃣ HERRAMIENTAS DISPONIBLES
      - read                           # Leer archivos
      - edit                           # Editar archivos
      - browser                        # Usar navegador
      - command                        # Ejecutar comandos
      - mcp                            # Usar MCP
      - switch                         # Cambiar entre modos
```

### 📝 Descripción Detallada de Cada Campo

#### 1️⃣ **Slug** (Requerido)
- **Propósito:** Identificador único del modo
- **Formato:** Solo letras minúsculas, números y guiones
- **Ejemplo:** `pricing-comparison-expert`, `api-doc-generator`
- **Regla:** Debe ser único en tu configuración

#### 2️⃣ **Name** (Requerido)
- **Propósito:** Nombre visible en la interfaz de usuario
- **Formato:** Texto legible, puede incluir espacios y mayúsculas
- **Ejemplo:** `Pricing Comparison Expert`, `API Documentation Generator`
- **Tip:** Usa nombres descriptivos y profesionales

#### 3️⃣ **Description** (Requerido)
- **Propósito:** Breve descripción del propósito del modo
- **Formato:** Una o dos líneas de texto
- **Ejemplo:** `Compare pricing across AI coding tools and generate executive reports`
- **Tip:** Sé conciso pero descriptivo

#### 4️⃣ **Scope** (Requerido)
- **Propósito:** Define dónde se guarda y aplica el modo
- **Opciones:**
  - `project`: Solo disponible en el proyecto actual (recomendado para modos específicos)
  - `global`: Disponible en todos los proyectos (para modos generales)
- **Regla:** Los modos de proyecto tienen precedencia sobre los globales

#### 5️⃣ **Role Definition** (Requerido) - EL CEREBRO
- **Propósito:** Define la personalidad, conocimiento y comportamiento del modo
- **Formato:** Texto multilínea usando `|`
- **Contenido típico:**
  - Quién es el modo (expertise)
  - Qué conocimientos tiene
  - Cómo debe trabajar
  - Qué debe producir
  - Principios y reglas a seguir

**Ejemplo:**
```yaml
roleDefinition: |
  You are IBM Bob, an expert at comparing the price and cost of
  coding agents in the market.
  
  ## Core Principles
  - IBM Bob Enterprise Plan: $20/user/month + $2.5 per million tokens
  - Always use current market data
  - Calculate cost per million tokens
  - Generate professional reports
```

**Piénsalo como:** Escribir una descripción de trabajo detallada para un empleado especializado.

#### 6️⃣ **When to Use** (Opcional pero Recomendado)
- **Propósito:** Guía para IBM Bob (especialmente Orchestrator) sobre cuándo usar este modo
- **Formato:** Texto multilínea
- **Ejemplo:**
```yaml
whenToUse: |
  Use this mode when you need to:
  - Compare pricing between AI coding tools
  - Generate cost analysis reports
  - Calculate ROI for enterprise clients
```
- **Beneficio:** Ayuda al modo Orchestrator a elegir el modo correcto automáticamente

#### 7️⃣ **Custom Instructions** (Opcional)
- **Propósito:** Instrucciones adicionales específicas para el modo
- **Formato:** Texto multilínea
- **Uso:** Para agregar comportamientos o restricciones específicas
- **Ejemplo:**
```yaml
customInstructions: |
  - Always verify pricing information is current
  - Include disclaimers about pricing changes
  - Format currency in USD
```

#### 8️⃣ **Available Tools / Groups** (Requerido)
- **Propósito:** Define qué herramientas puede usar el modo
- **Opciones disponibles:**
  - `read`: Leer archivos del proyecto
  - `edit`: Crear y modificar archivos
  - `browser`: Automatización de navegador web
  - `command`: Ejecutar comandos en terminal
  - `mcp`: Usar Model Context Protocol (herramientas externas)
  - `switch`: Cambiar entre diferentes modos

**Ejemplo completo:**
```yaml
groups:
  - read      # Necesario para analizar código
  - edit      # Necesario para crear reportes
  - browser   # Para buscar precios actualizados
  - mcp       # Para usar herramientas de búsqueda
```

**Principio de seguridad:** Solo incluye las herramientas que el modo realmente necesita.

### 🎯 Ejemplo Completo de Anatomía

```yaml
customModes:
  - slug: pricing-comparison-expert
    name: Pricing Comparison Expert
    description: Compare AI coding tool pricing and generate executive reports
    scope: project
    
    roleDefinition: |
      You are IBM Bob, an expert at comparing the price and cost of
      coding agents in the market.
      
      ## Core Principles
      - IBM Bob Enterprise Plan: $20/user/month + $2.5 per million tokens
      - Always use current market data
      - Calculate total cost of ownership (TCO)
      
      ## You excel at:
      - Using websearch to find current pricing
      - Creating professional Word documents
      - Calculating ROI and cost comparisons
    
    whenToUse: |
      Use this mode when you need to compare pricing between
      IBM Bob and competitors like GitHub Copilot, Cursor, or Claude Code.
    
    customInstructions: |
      - Always include pricing disclaimers
      - Format all currency in USD
      - Generate executive-level reports
    
    groups:
      - read
      - edit
      - browser
      - command
      - mcp
```

### 🧠 La Parte Más Importante: roleDefinition

Esto es donde le dices a IBM Bob:
- **Quién es:** "Eres un experto en comparación de precios"
- **Qué sabe:** "Conoces los precios de todas las herramientas de IA"
- **Cómo trabaja:** "Siempre buscas información actualizada"
- **Qué produce:** "Generas reportes ejecutivos en formato Word"

**Piénsalo como escribir una descripción de trabajo para un empleado.**

## 🚀 Ejercicio Práctico: Pricing Comparison Expert

Vamos a crear un modo especializado que compara los precios de IBM Bob con la competencia (GitHub Copilot, Cursor, Claude Code).

### Paso 1: Entender el Caso de Uso

**Escenario:**
Eres parte del equipo de ventas de IBM Bob y necesitas crear comparaciones de precios para clientes potenciales. El modo debe:

1. ✅ Buscar información actualizada de precios en la web
2. ✅ Calcular costo por millón de tokens
3. ✅ Comparar con IBM Bob Enterprise Plan
4. ✅ Generar un documento ejecutivo profesional
5. ✅ Incluir análisis de valor (ROI)

### Paso 2: Analizar el Modo Existente

Ya tenemos un modo base en `bob-custom-modes.yaml`. Vamos a analizarlo.

**Abre el archivo y examina:**

```yaml
slug: Bob-pricing-comparison
name: Pricing Comparison Expert
```

![Custom Mode Structure](../assets/lab4-mode-structure.png)

**Componentes Clave:**

#### 1️⃣ **roleDefinition** - El Cerebro del Modo

```yaml
roleDefinition: |
  You are IBM Bob, an expert at comparing the price and cost of 
  coding agents in the market...
```

**Esto define:**
- La personalidad del modo
- El conocimiento especializado
- Los principios que debe seguir
- Las capacidades específicas

#### 2️⃣ **Core Principles** - Las Reglas del Juego

```yaml
## Core Principles

- **IBM Bob Enterprise Plan is priced in this way: 
  a user fee (20 per user per month) and then 
  consumption based on 2.5 dollars per million tokens.
```

**Define:**
- Información específica del dominio
- Fórmulas y cálculos
- Fuentes de datos
- Restricciones y reglas

#### 3️⃣ **Capabilities** - Lo que Puede Hacer

```yaml
## You excel at:
  - Using websearch MCP (if available)
  - Use reasonable averages to estimate
  - Create a final report in a word document
```

**Especifica:**
- Herramientas que puede usar
- Formatos de salida
- Metodologías

#### 4️⃣ **Groups** - Permisos

```yaml
groups:
  - read      # Leer archivos
  - edit      # Crear/editar archivos
  - command   # Ejecutar comandos
  - mcp       # Usar MCP tools (búsqueda web)
  - browser   # Automatización de browser
```

### Paso 3: Importar el Modo Personalizado

Ahora vamos a importar este modo en IBM Bob usando la interfaz gráfica.

**1. Abre la configuración de IBM Bob:**

- Haz clic en el ícono de configuración (⚙️)
![Mode Settings](../assets/lab4-mode-settings.png)

**2. Navega a la sección de Modos:**

- En el menú lateral izquierdo, busca y haz clic en **"Modes"** (Modos)
- Verás la lista de modos existentes (Ask, Plan, Code, Advanced, Orchestrator)

![Import Mode](../assets/lab4-import-model.png)

**3. Importa el modo desde el archivo YAML:**

- Haz clic en el botón **"Import"** (Importar) ubicado en la parte superior de la sección de modos
- Se abrirá un explorador de archivos
- Navega hasta el directorio `lab-4-modo-personalizado/`
- Selecciona el archivo `bob-custom-modes.yaml`
- Haz clic en **"Open"** (Abrir)

![Import Mode Button](../assets/lab4-import-yaml.png)

**4. Verifica la importación:**

- IBM Bob cargará automáticamente el modo desde el archivo YAML
- Deberías ver un mensaje de confirmación: "Mode imported successfully"
- El nuevo modo aparecerá en la lista de modos disponibles

![Import Mode Button](../assets/lab4-import-confirmation.png)

**5. Confirma que el modo está disponible:**

- Haz clic en el selector de modos de IBM Bob ubicado en la parte superior derecha de la ventana
- Deberías ver **"Pricing Comparison Expert"** en la lista de modos

![Mode Selector](../assets/lab4-mode-viewer.png)

**💡 Nota:** No necesitas reiniciar IBM Bob. El modo estará disponible inmediatamente después de importarlo.

### Paso 4: Probar el Modo

Ahora vamos a usar nuestro modo personalizado.

**1. Activa el modo:**

Haz clic en el selector de modos de IBM Bob ubicado en el chat lateral y selecciona **Pricing Comparison Expert**.

![Mode Selector](../assets/lab4-mode-select.png)

**2. Abre el chat de IBM Bob y prueba:**

```
Necesito crear una comparación de precios entre IBM Bob 
Enterprise Plan y Cursor Team Plan para un cliente que 
tiene 50 desarrolladores.

Asume que cada desarrollador consume aproximadamente 
10 millones de tokens al mes.

Genera un documento ejecutivo con:
1. Comparación de costos anuales
2. Análisis de características
3. ROI estimado
4. Recomendación
```

**🎯 Observa cómo el modo:**
- Usa su conocimiento especializado de precios
- Busca información actualizada (si MCP está configurado)
- Calcula costos por millón de tokens
- Genera un documento profesional
- Incluye análisis de valor

![Mode in Action](../assets/lab4-mode-action.png)

**3. Prueba con otro competidor:**

```
Ahora compara IBM Bob con GitHub Copilot Enterprise 
para el mismo escenario (50 devs, 10M tokens/mes).
```

### Paso 5: Personalizar el Modo

Vamos a modificar el modo para agregar más funcionalidades.

**Abre `bob-custom-modes.yaml` y agrega:**

```yaml
roleDefinition: |
  # ... contenido existente ...
  
  ## Additional Capabilities (NUEVO)
  
  - **Generate ROI Calculator**: Create an interactive calculator
  - **Include Case Studies**: Reference real customer success stories
  - **Competitive Matrix**: Create detailed feature comparison tables
  - **TCO Analysis**: Calculate Total Cost of Ownership over 3 years
```

**Guarda y recarga IBM Bob.**

### Paso 6: Crear Tu Propio Modo

Ahora es tu turno. Vamos a crear un modo completamente nuevo.

volvamos a donde importaste el archivo `bob-custom-modes.yaml` y esta vez en vez de presionar el botón de importar presionamos el botón de crear

![Mode Selector](../assets/lab4-create-models.png)

deberás llenar este formulario y presionar el botón de crear

![Mode Selector](../assets/lab4-form.png)

**Escenario:** Crea un modo "API Documentation Expert" que:
- Analiza código de APIs
- Genera documentación OpenAPI/Swagger
- Crea ejemplos de uso
- Genera tests de integración

**Plantilla para empezar:**

```yaml
customModes:
  - slug: api-documentation-expert
    name: API Documentation Expert
    roleDefinition: |
      You are IBM Bob, an expert at analyzing REST APIs and 
      generating comprehensive documentation.
      
      ## Core Principles
      
      - Always follow OpenAPI 3.0 specification
      - Generate realistic examples
      - Include error scenarios
      - Create Postman collections
      
      ## You excel at:
      
      - Analyzing Express.js, FastAPI, Spring Boot APIs
      - Generating OpenAPI/Swagger specs
      - Creating interactive documentation
      - Writing integration tests
      
    whenToUse: |
      Use this mode when you need to document an API or 
      generate API specifications.
      
    description: Generate comprehensive API documentation
    groups:
      - read
      - edit
      - command
    source: project
```

**Ejercicio:**
1. Copia esta plantilla
2. Personalízala según tus necesidades
3. Instálala en IBM Bob
4. Pruébala con la API del LAB 1

## 🆘 Solución de Problemas Comunes

### Problema 1: "No veo mi modo en la lista"
**Solución:**
1. Verifica que el archivo YAML esté en la ubicación correcta
2. Reinicia la IDE de IBM Bob
3. Verifica que no haya errores de sintaxis en el YAML

### Problema 2: "El modo no hace lo que espero"
**Solución:**
1. Revisa el `roleDefinition` - debe ser muy específico
2. Agrega más ejemplos de lo que debe hacer
3. Prueba con instrucciones más detalladas

### Problema 3: "Error de permisos"
**Solución:**
1. Verifica la sección `groups`
2. Agrega los permisos necesarios (read, edit, mcp, etc.)
3. Reinicia la IDE de IBM Bob después de cambiar permisos

### Problema 4: "El YAML tiene errores"
**Solución:**
1. Verifica la indentación (usa espacios, no tabs)
2. Asegúrate que todos los strings multilínea usen `|`
3. Usa un validador YAML online si es necesario

### Problema 5: "El modo no usa MCP"
**Solución:**
1. Verifica que `mcp` esté en la lista de `groups`
2. Asegúrate que MCP esté configurado (ver LAB 5)
3. Menciona explícitamente en roleDefinition que debe usar MCP

---

## 🎉 Lo Que Acabas de Lograr

En solo 12 minutos, has:
1. ✅ Creado tu primer modo personalizado de IBM Bob
2. ✅ Entendido la estructura de un modo (YAML)
3. ✅ Configurado permisos y capacidades
4. ✅ Probado el modo con casos reales

**La diferencia clave de IBM Bob:** Puedes crear expertos especializados para cualquier dominio, algo que ninguna otra herramienta permite.

## 🎓 Ejercicios Desafío

### Desafío 1: Security Auditor Mode
```yaml
Crea un modo especializado en auditorías de seguridad que:
- Conoce OWASP Top 10
- Identifica CVEs específicos
- Genera reportes de compliance
- Sugiere remediaciones priorizadas
```

### Desafío 2: Database Optimizer Mode
```yaml
Crea un modo que:
- Analiza queries SQL/NoSQL
- Sugiere índices
- Detecta N+1 queries
- Optimiza performance
```

### Desafío 3: DevOps Expert Mode
```yaml
Crea un modo que:
- Revisa Dockerfiles
- Optimiza CI/CD pipelines
- Analiza Kubernetes manifests
- Sugiere mejoras de infraestructura
```

## 💡 Mejores Prácticas para Modos Personalizados

### ✅ DO (Hacer)

1. **Sé específico en roleDefinition**
   - Define claramente el dominio de expertise
   - Incluye ejemplos concretos
   - Especifica formatos de salida

2. **Usa Core Principles**
   - Define reglas claras
   - Incluye fórmulas y cálculos
   - Especifica fuentes de datos

3. **Documenta whenToUse**
   - Casos de uso claros
   - Ejemplos de cuándo NO usar el modo

4. **Asigna permisos apropiados**
   - Solo los grupos necesarios
   - Principio de menor privilegio

5. **Versiona tus modos**
   - Usa Git para control de versiones
   - Documenta cambios

### ❌ DON'T (No Hacer)

1. **No hagas modos demasiado genéricos**
   - Mejor varios modos específicos que uno genérico

2. **No incluyas información sensible**
   - No API keys en roleDefinition
   - Usa variables de entorno

3. **No des permisos innecesarios**
   - Si no necesita browser, no lo incluyas

4. **No olvides documentar**
   - Siempre incluye description y whenToUse

## 📤 Exportar Modos Personalizados

Una vez que hayas creado y probado tu modo personalizado, puedes exportarlo para compartirlo con otros miembros de tu equipo o la comunidad.

### ¿Por Qué Exportar Modos?

- **Compartir con el equipo:** Distribuye modos especializados a otros desarrolladores
- **Backup:** Guarda una copia de tus modos personalizados
- **Versionado:** Mantén diferentes versiones de tus modos
- **Colaboración:** Comparte modos útiles con la comunidad

### Paso a Paso: Exportar un Modo

**1. Abre la configuración de IBM Bob:**

- Haz clic en el ícono de configuración (⚙️):

![Mode Settings](../assets/lab4-mode-settings.png)

**2. Navega a la sección de Modos:**

- En el menú lateral izquierdo, haz clic en **"Modes"** (Modos)
- Verás la lista de todos tus modos disponibles

![Mode Settings](../assets/lab4-models.png)

**3. Selecciona el modo que deseas exportar:**

- Haz clic en el modo que quieres exportar (por ejemplo, "Web designer")
- Se abrirá la configuración detallada del modo

![Mode Selector](../assets/lab4-export-mode.png)

**4. Exporta el modo:**

- Haz clic en el botón **"Export"** (Exportar) ubicado en la parte superior o inferior de la configuración del modo
- Se abrirá un diálogo para guardar el archivo
- Elige la ubicación donde deseas guardar el archivo
- El archivo se guardará con el nombre del modo y extensión `.yaml` (por ejemplo, `web-designer-export.yaml`)

![Export Mode](../assets/lab4-yaml.png)

**5. Verifica el archivo exportado:**

- Navega a la ubicación donde guardaste el archivo
- Abre el archivo `.yaml` para verificar que contiene toda la configuración del modo
- El archivo estará listo para compartir o importar en otra instalación de IBM Bob

### 💡 Consejos para Exportar Modos

**Antes de exportar:**
- ✅ Prueba el modo exhaustivamente
- ✅ Verifica que toda la configuración esté completa
- ✅ Asegúrate de que no contenga información sensible (API keys, tokens, etc.)
- ✅ Documenta bien el `description` y `whenToUse`

**Al compartir:**
- 📝 Incluye un README con instrucciones de uso
- 📝 Documenta los requisitos (MCP tools necesarios, etc.)
- 📝 Proporciona ejemplos de uso
- 📝 Indica la versión de IBM Bob compatible

**Ejemplo de estructura para compartir:**
```
mi-modo-personalizado/
├── pricing-comparison-expert.yaml    # El modo exportado
├── README.md                          # Documentación
├── examples/                          # Ejemplos de uso
│   └── example-usage.md
└── screenshots/                       # Capturas de pantalla
    └── mode-in-action.png
```

### 🔄 Ciclo Completo: Importar → Personalizar → Exportar

1. **Importar:** Carga un modo base o de la comunidad
2. **Personalizar:** Ajusta el modo a tus necesidades específicas
3. **Probar:** Valida que funcione correctamente
4. **Exportar:** Guarda y comparte tu modo mejorado

Este ciclo te permite colaborar y mejorar continuamente los modos personalizados.

## 🔄 Próximos Pasos

¡Excelente trabajo! Ahora sabes cómo crear modos personalizados de IBM Bob.

**Continúa con:** [LAB 5: Conecta IBM Bob al Mundo - MCP con Tavily](../lab-5-mcp-tavily/README.md)

En el siguiente laboratorio, aprenderás a integrar herramientas externas con IBM Bob usando MCP.

## 📚 Recursos Adicionales

- [Documentación Oficial de IBM Bob](https://bob.ibm.com/docs/ide)

## 💬 ¿Preguntas?

¿Necesitas ayuda con este laboratorio? Contacta a nuestros expertos:

- **Rodrigo Seguel:** [rseguel@cl.ibm.com](mailto:rseguel@cl.ibm.com)
- **Pedro Kara:** [pkara@ibm.com](mailto:pkara@ibm.com)
- **Luis Reyes:** [luisreyes@ibm.com](mailto:luisreyes@ibm.com)

---

<div align="center">
  <p><strong>⏱️ Tiempo estimado completado: 12 minutos</strong></p>
  <p>Continúa con el <a href="../lab-5-mcp-tavily/README.md">LAB 5 →</a></p>
</div>