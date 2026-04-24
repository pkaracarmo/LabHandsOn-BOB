# 🚀 LAB 4: Crea tu Propio Bob - Modo Personalizado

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

## 🤔 ¿Qué son los Modos Personalizados?

Los **modos personalizados** te permiten crear "versiones especializadas" de Bob para tareas específicas de tu organización. Es como contratar un experto dedicado que conoce exactamente tu dominio.

### 💡 Casos de Uso Reales

| Industria | Modo Personalizado | Beneficio |
|-----------|-------------------|-----------|
| **Fintech** | Compliance Checker | Valida código contra PCI-DSS, SOC2 |
| **Healthcare** | HIPAA Validator | Asegura cumplimiento HIPAA |
| **E-commerce** | Pricing Analyst | Compara precios con competencia |
| **DevOps** | Infrastructure Auditor | Revisa IaC contra best practices |
| **Legal** | Contract Reviewer | Analiza contratos y términos |

### 🏆 Ventaja Competitiva

**Ninguna otra herramienta permite esto:**
- ❌ **GitHub Copilot:** No tiene modos personalizables
- ❌ **Cursor:** No permite crear agentes especializados
- ❌ **Claude Code:** Limitado a configuración básica
- ✅ **Bob:** Modos completamente personalizables con YAML

## 📋 Anatomía de un Modo Personalizado

Un modo personalizado se define en un archivo YAML con esta estructura:

```yaml
customModes:
  - slug: nombre-unico-del-modo          # Identificador único
    name: Nombre Visible del Modo        # Nombre que verás en la UI
    roleDefinition: |                    # Definición del rol (lo más importante)
      Descripción detallada del rol...
    whenToUse: |                         # Cuándo usar este modo
      Descripción de casos de uso...
    description: Descripción corta       # Descripción breve
    groups:                              # Permisos y capacidades
      - read                             # Leer archivos
      - edit                             # Editar archivos
      - command                          # Ejecutar comandos
      - mcp                              # Usar MCP tools
      - browser                          # Usar browser automation
    source: project                      # Ámbito del modo
```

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

**2. O manualmente:**
- Abre VS Code Settings (Cmd/Ctrl + ,)
- Busca "Bob Custom Modes"
- Pega el contenido del archivo YAML

![Install Custom Mode](../assets/lab4-install-mode.png)

**3. Reinicia Bob:**
```
Cmd/Ctrl + Shift + P → Bob: Reload Window
```

**4. Verifica la instalación:**
```
Cmd/Ctrl + Shift + P → Bob: Switch Mode
```

Deberías ver: `Pricing Comparison Expert` en la lista.

![Mode List](../assets/lab4-mode-list.png)

### Paso 4: Probar el Modo

Ahora vamos a usar nuestro modo personalizado.

**1. Activa el modo:**
```
Cmd/Ctrl + Shift + P → Bob: Switch Mode → Pricing Comparison Expert
```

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

## 📊 Comparación: Modos Personalizados

| Característica | Bob Custom Modes | Otros IDEs |
|----------------|------------------|------------|
| **Facilidad de creación** | ✅ YAML simple | ❌ No disponible |
| **Conocimiento especializado** | ✅ Ilimitado | ❌ N/A |
| **Integración con MCP** | ✅ Nativa | ❌ N/A |
| **Compartir con equipo** | ✅ Archivo YAML | ❌ N/A |
| **Marketplace** | ✅ Disponible | ❌ N/A |
| **Versionamiento** | ✅ Git-friendly | ❌ N/A |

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