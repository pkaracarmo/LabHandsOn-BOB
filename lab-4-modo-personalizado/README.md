# 🚀 LAB 4: Crea tu Propio Bob - Modo Personalizado

> **📖 IMPORTANTE:** Para una mejor experiencia de lectura, activa el **Markdown Preview**:
> - Presiona `Cmd + Shift + V` (Mac) o `Ctrl + Shift + V` (Windows/Linux)
> - O haz clic derecho en este archivo y selecciona "Open Preview"
> - Esto te permitirá ver las imágenes, diagramas y formato correctamente

![Custom Mode Banner](../assets/lab4-custom-mode.png)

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

En este lab crearás tu primer modo personalizado de Bob. Piensa en ello como "entrenar" a Bob para ser un experto en algo específico.

**Analogía:** Es como contratar un consultor especializado:
- Un consultor genérico sabe un poco de todo
- Un consultor especializado es experto en UN tema específico
- **Tu modo personalizado = Consultor especializado**

### Lo Que Necesitas Saber

**No te preocupes si:**
- ❌ Nunca has creado un modo antes
- ❌ No conoces YAML en profundidad
- ❌ No sabes qué poner en cada sección

**Bob te guiará paso a paso** y usaremos una plantilla lista para modificar.

### Resultado Final

Al terminar este lab, tendrás:
1. ✅ Un modo personalizado funcionando
2. ✅ Entendimiento de cómo crear más modos
3. ✅ Capacidad de adaptar Bob a tus necesidades específicas

---

## 🤔 ¿Qué son los Modos Personalizados?

Los **modos personalizados** te permiten crear "versiones especializadas" de Bob para tareas específicas de tu organización.

### 💡 Casos de Uso Reales

| Industria | Modo Personalizado | Beneficio |
|-----------|-------------------|-----------|
| **Fintech** | Compliance Checker | Valida código contra PCI-DSS, SOC2 |
| **Healthcare** | HIPAA Validator | Asegura cumplimiento HIPAA |
| **E-commerce** | Pricing Analyst | Compara precios con competencia |
| **DevOps** | Infrastructure Auditor | Revisa IaC contra best practices |
| **Legal** | Contract Reviewer | Analiza contratos y términos |

---

## 📋 Anatomía de un Modo Personalizado (Versión Simple)

Un modo personalizado tiene 4 partes principales:

```yaml
customModes:
  - slug: nombre-del-modo              # 1️⃣ ID único (sin espacios)
    name: Nombre Visible               # 2️⃣ Lo que ves en la UI
    
    roleDefinition: |                  # 3️⃣ EL CEREBRO (más importante)
      Aquí defines QUÉ sabe hacer el modo
      y CÓMO debe comportarse
    
    groups:                            # 4️⃣ PERMISOS
      - read                           # ¿Puede leer archivos?
      - edit                           # ¿Puede editar archivos?
      - mcp                            # ¿Puede usar herramientas externas?
```

### 🧠 La Parte Más Importante: roleDefinition

Esto es donde le dices a Bob:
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
  You are Bob, an expert at comparing the price and cost of 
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

- **Bob Enterprise Plan is priced in this way: 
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

### Paso 3: Instalar el Modo Personalizado

Ahora vamos a instalar este modo en Bob.

**1. Copia el archivo de configuración:**

```bash
# Desde el directorio del lab
cp bob-custom-modes.yaml ~/.bob/custom-modes.yaml
```

**2. O manualmente en la IDE de Bob:**
- Abre la configuración (Cmd/Ctrl + ,)
- Busca "Bob Custom Modes"
- Pega el contenido del archivo YAML

![Install Custom Mode](../assets/lab4-install-mode.png)

**3. Reinicia Bob:**

Simplemente reinicia la IDE de Bob para cargar el nuevo modo.

**4. Verifica la instalación:**

Haz clic en el selector de modos de Bob ubicado en la parte superior derecha de la ventana. Deberías ver: `Pricing Comparison Expert` en la lista.

![Mode List](../assets/lab4-mode-list.png)

### Paso 4: Probar el Modo

Ahora vamos a usar nuestro modo personalizado.

**1. Activa el modo:**

Haz clic en el selector de modos de Bob ubicado en la parte superior derecha de la ventana y selecciona **Pricing Comparison Expert**.

**2. Abre el chat de Bob y prueba:**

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

**Guarda y recarga Bob.**

### Paso 6: Crear Tu Propio Modo

Ahora es tu turno. Vamos a crear un modo completamente nuevo.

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
      You are Bob, an expert at analyzing REST APIs and 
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
3. Instálala en Bob
4. Pruébala con la API del LAB 1

## 🆘 Solución de Problemas Comunes

### Problema 1: "No veo mi modo en la lista"
**Solución:**
1. Verifica que el archivo YAML esté en la ubicación correcta
2. Reinicia la IDE de Bob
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
3. Reinicia la IDE de Bob después de cambiar permisos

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
1. ✅ Creado tu primer modo personalizado de Bob
2. ✅ Entendido la estructura de un modo (YAML)
3. ✅ Configurado permisos y capacidades
4. ✅ Probado el modo con casos reales

**La diferencia clave de Bob:** Puedes crear expertos especializados para cualquier dominio, algo que ninguna otra herramienta permite.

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

## 🌐 Publicar en el Marketplace (Opcional)

Si tu modo es útil para otros, puedes publicarlo:

**1. Prepara tu modo:**
```bash
# Valida el YAML
bob validate-mode bob-custom-modes.yaml

# Genera documentación
bob generate-mode-docs bob-custom-modes.yaml
```

**2. Publica:**
```bash
bob publish-mode bob-custom-modes.yaml
```

**3. Comparte:**
- URL del marketplace
- README con ejemplos
- Video demo (opcional)

## 🔄 Próximos Pasos

¡Excelente trabajo! Ahora sabes cómo crear modos personalizados de Bob.

**Continúa con:** [LAB 5: Conecta Bob al Mundo - MCP con Tavily](../lab-5-mcp-tavily/README.md)

En el siguiente laboratorio, aprenderás a integrar herramientas externas con Bob usando MCP.

## 📚 Recursos Adicionales

- [Documentación de Custom Modes](https://bob.ibm.com/docs/custom-modes)
- [Marketplace de Modos](https://bob.ibm.com/marketplace)
- [Ejemplos de Modos](https://github.com/ibm/bob-custom-modes)
- [YAML Schema Reference](https://bob.ibm.com/docs/mode-schema)
- [Video Tutorial](https://bob.ibm.com/videos/custom-modes)

## 💬 ¿Preguntas?

- Pregúntale a Bob: "Explícame más sobre modos personalizados"
- [FAQ de Custom Modes](https://bob.ibm.com/docs/faq/custom-modes)
- [Discord - Canal #custom-modes](https://discord.gg/bob-ai)

---

<div align="center">
  <p><strong>⏱️ Tiempo estimado completado: 12 minutos</strong></p>
  <p>Continúa con el <a href="../lab-5-mcp-tavily/README.md">LAB 5 →</a></p>
</div>