# 🔌 LAB 5: Conecta Bob al Mundo - MCP con Tavily

> **📖 IMPORTANTE:** Para una mejor experiencia de lectura, activa el **Markdown Preview**:
> - Presiona `Cmd + Shift + V` (Mac) o `Ctrl + Shift + V` (Windows/Linux)
> - O haz clic derecho en este archivo y selecciona "Open Preview"
> - Esto te permitirá ver las imágenes, diagramas y formato correctamente

![MCP Tavily Banner](../assets/lab5-mcp-tavily.png)

**Duración:** 12 minutos  
**Dificultad:** ⭐⭐⭐ Avanzado  
**Objetivo:** Integrar Bob con Tavily Search API usando MCP

## 🎯 Objetivos de Aprendizaje

Al finalizar este laboratorio, serás capaz de:
- ✅ Entender qué es MCP (Model Context Protocol)
- ✅ Configurar Tavily Search API
- ✅ Conectar Bob con herramientas externas
- ✅ Realizar búsquedas web en tiempo real desde Bob
- ✅ Combinar MCP con modos personalizados
- ✅ Crear tus propias integraciones MCP

## 🤔 ¿Qué es MCP? (Explicación Simple)

### Analogía del Traductor

Imagina que Bob es un experto que solo habla español, y Tavily (búsqueda web) solo habla inglés.

**Sin MCP:**
```
Bob: "No puedo buscar en la web, no hablo ese idioma"
```

**Con MCP:**
```
MCP: "Yo traduzco entre Bob y Tavily"
Bob: "Ahora puedo buscar en la web a través de MCP"
```

### En Términos Técnicos (Opcional)

**MCP (Model Context Protocol)** es un protocolo estándar que permite a Bob:
- Comunicarse con herramientas externas de forma segura
- Obtener información en tiempo real
- Ejecutar acciones en otros sistemas
- Mantener la seguridad y control

**Piénsalo como:** Un adaptador universal que conecta Bob con el mundo exterior.

### ¿Qué Puedes Conectar con MCP?

- 🔍 **Búsqueda Web** (Tavily, Google)
- 💬 **Comunicación** (Slack, Teams)
- 📊 **Bases de Datos** (PostgreSQL, MongoDB)
- 🔧 **APIs** (GitHub, Jira, cualquier API REST)
- 📁 **Almacenamiento** (S3, Google Drive)
- 🤖 **Automatización** (Zapier, n8n)

**En este lab usaremos Tavily, pero el concepto aplica para cualquier herramienta.**

---

## 💡 ¿Por Qué MCP es un Game-Changer?

### El Problema Sin MCP
```
Usuario: "¿Cuánto cuesta GitHub Copilot Enterprise?"
Bob: "Según mis datos de entrenamiento de [fecha antigua]..."
```
❌ Información desactualizada
❌ No puede verificar precios actuales
❌ Limitado a conocimiento estático

### La Solución Con MCP
```
Usuario: "¿Cuánto cuesta GitHub Copilot Enterprise?"
Bob: [Busca en Tavily] "Según la página oficial (actualizada hoy)..."
```
✅ Información en tiempo real
✅ Fuentes verificables
✅ Conocimiento dinámico

**Esto significa que Bob puede:**
- 🌐 Buscar información actualizada mientras trabajas
- 📊 Verificar datos en tiempo real
- 🔗 Conectarse con cualquier herramienta externa
- 🤖 Automatizar tareas que requieren datos externos

## 🔍 ¿Qué es Tavily?

**Tavily** es una API de búsqueda optimizada para IA que:
- 🎯 Devuelve resultados relevantes y estructurados
- ⚡ Es más rápida que Google Search API
- 💰 Tiene un tier gratuito generoso
- 🤖 Está diseñada específicamente para LLMs

### Casos de Uso

1. **Investigación en tiempo real:** Precios actuales, noticias, tendencias
2. **Verificación de hechos:** Validar información
3. **Análisis competitivo:** Comparar productos/servicios
4. **Documentación actualizada:** Buscar APIs, frameworks
5. **Datos de mercado:** Estadísticas, reportes

## 🚀 Ejercicio Práctico

### Paso 1: Obtener API Key de Tavily

**1. Visita Tavily:**
```
https://www.tavily.com
```

**2. Crea una cuenta gratuita:**
- Click en "Sign Up"
- Usa tu email corporativo o personal
- Verifica tu email

![Tavily Signup](../assets/lab5-tavily-signup.png)

**3. Obtén tu API Key:**
- Ve a Dashboard
- Copia tu API Key
- **Guárdala en un lugar seguro** (la necesitarás en el siguiente paso)

![Tavily API Key](../assets/lab5-tavily-apikey.png)

**4. Verifica el tier gratuito:**
```
✅ 1,000 búsquedas/mes gratis
✅ Sin tarjeta de crédito requerida
✅ Acceso completo a la API
```

### Paso 2: Configurar Variables de Entorno

Vamos a crear un archivo `.env` para almacenar la API key de forma segura.

**1. Crea el archivo `.env`:**

```bash
cd lab-5-mcp-tavily
touch .env
```

**2. Agrega tu API key:**

```env
# Tavily Search API
TAVILY_API_KEY=tvly-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx

# Configuración opcional
TAVILY_MAX_RESULTS=5
TAVILY_SEARCH_DEPTH=advanced
```

**3. Crea `.env.example` (sin la key real):**

```env
# Tavily Search API
TAVILY_API_KEY=your_tavily_api_key_here

# Configuración opcional
TAVILY_MAX_RESULTS=5
TAVILY_SEARCH_DEPTH=advanced
```

**4. Agrega `.env` a `.gitignore`:**

```bash
echo ".env" >> .gitignore
```

![Environment Setup](../assets/lab5-env-setup.png)

### Paso 3: Configurar MCP en Bob

Ahora vamos a configurar Bob para usar Tavily a través de MCP.

**1. Abre la configuración de la IDE de Bob:**

Ve a Preferencias → Configuración en el menú de la IDE.

**2. Busca la sección MCP y agrega la configuración:**
```json
{
  "bob.mcp.servers": {
    "tavily": {
      "command": "npx",
      "args": [
        "-y",
        "@modelcontextprotocol/server-tavily"
      ],
      "env": {
        "TAVILY_API_KEY": "${env:TAVILY_API_KEY}"
      }
    }
  }
}
```

![MCP Configuration](../assets/lab5-mcp-config.png)

**3. Reinicia la IDE de Bob:**

Simplemente reinicia la aplicación.

**4. Verifica la conexión:**

Verifica el estado de MCP en la configuración de Bob.

Deberías ver:
```
✅ Tavily MCP Server: Connected
```

### Paso 4: Probar la Integración

Vamos a probar que Bob puede buscar en la web usando Tavily.

**1. Cambia a Advance Mode:**

Haz clic en el selector de modos de Bob ubicado en la parte superior derecha de la ventana y selecciona **🚀 Advance**.

> **Nota:** Solo Advance Mode puede usar MCP tools.

**2. Abre el chat de Bob y prueba:**

```
Busca en la web la información más reciente sobre los 
precios de GitHub Copilot Enterprise.

Necesito:
1. Precio por usuario/mes
2. Características incluidas
3. Límites de uso
4. Fecha de la información
```

**🎯 Observa cómo Bob:**
- Usa Tavily para buscar en tiempo real
- Obtiene información actualizada
- Cita las fuentes
- Estructura la respuesta

![Tavily Search Results](../assets/lab5-search-results.png)

**3. Prueba una búsqueda más compleja:**

```
Busca y compara los precios actuales de:
- GitHub Copilot Enterprise
- Cursor Team Plan
- Claude Code Team

Para cada uno, necesito:
- Precio base
- Costo por token/request adicional
- Límites incluidos
- Fuente de la información
```

### Paso 5: Combinar MCP con Modo Personalizado

Ahora viene la parte poderosa: combinar nuestro modo "Pricing Comparison Expert" con MCP.

**1. Activa el modo personalizado:**

Haz clic en el selector de modos de Bob ubicado en la parte superior derecha de la ventana y selecciona **Pricing Comparison Expert**.

**2. Verifica que MCP esté habilitado:**

En el archivo `bob-custom-modes.yaml`, asegúrate que el modo tenga:
```yaml
groups:
  - mcp  # ✅ Esto habilita MCP
```

**3. Usa el modo con búsqueda web:**

```
Crea una comparación de precios actualizada entre 
IBM Bob Enterprise y Cursor Team para un equipo de 
30 desarrolladores.

Usa búsqueda web para obtener los precios más recientes 
y genera un documento ejecutivo con:

1. Comparación de costos (mensual y anual)
2. Análisis de características
3. Cálculo de ROI
4. Recomendación
5. Fuentes de información
```

**🎯 Observa cómo el modo:**
- Usa su conocimiento especializado (del roleDefinition)
- Busca información actualizada (con Tavily MCP)
- Combina ambas fuentes
- Genera un análisis completo

![Mode + MCP](../assets/lab5-mode-mcp.png)

### Paso 6: Casos de Uso Avanzados

**Caso 1: Investigación de Vulnerabilidades**

```
Busca información sobre las vulnerabilidades CVE más 
recientes en Node.js y Express.js.

Para cada una:
- CVE ID
- Severidad
- Descripción
- Versiones afectadas
- Remediación
- Fecha de publicación
```

**Caso 2: Análisis de Tendencias**

```
Busca las tendencias actuales en desarrollo de IA:
- Frameworks más populares
- Nuevas herramientas
- Mejores prácticas emergentes
- Estadísticas de adopción
```

**Caso 3: Documentación Actualizada**

```
Busca la documentación más reciente de la API de 
OpenAI GPT-4 Turbo, específicamente:
- Límites de tokens
- Precios
- Nuevas características
- Ejemplos de uso
```

## 🛠️ Crear Tu Propia Integración MCP

Puedes crear integraciones MCP personalizadas para cualquier herramienta.

### Ejemplo: Integración con Slack

**1. Crea el servidor MCP:**

```javascript
// mcp-slack-server.js
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { WebClient } from '@slack/web-api';

const slack = new WebClient(process.env.SLACK_TOKEN);

const server = new Server({
  name: 'slack-mcp-server',
  version: '1.0.0',
});

server.setRequestHandler('tools/list', async () => ({
  tools: [
    {
      name: 'send_slack_message',
      description: 'Send a message to a Slack channel',
      inputSchema: {
        type: 'object',
        properties: {
          channel: { type: 'string' },
          message: { type: 'string' },
        },
        required: ['channel', 'message'],
      },
    },
  ],
}));

server.setRequestHandler('tools/call', async (request) => {
  if (request.params.name === 'send_slack_message') {
    const { channel, message } = request.params.arguments;
    await slack.chat.postMessage({ channel, text: message });
    return { content: [{ type: 'text', text: 'Message sent!' }] };
  }
});

const transport = new StdioServerTransport();
await server.connect(transport);
```

**2. Configura en Bob:**

```json
{
  "bob.mcp.servers": {
    "slack": {
      "command": "node",
      "args": ["mcp-slack-server.js"],
      "env": {
        "SLACK_TOKEN": "${env:SLACK_TOKEN}"
      }
    }
  }
}
```

## 📊 Comparación de Integraciones

| Herramienta | Bob + MCP | Competencia |
|-------------|-----------|-------------|
| **Tavily Search** | ✅ Nativa | ❌ |
| **Slack** | ✅ Posible | ⚠️ Limitada |
| **Jira** | ✅ Posible | ⚠️ Limitada |
| **GitHub** | ✅ Nativa | ✅ Nativa |
| **Databases** | ✅ Posible | ❌ |
| **Custom APIs** | ✅ Ilimitado | ❌ |

## 🎓 Ejercicios Desafío

### Desafío 1: Multi-Source Research
```
Usa Tavily para buscar información de múltiples fuentes 
sobre un tema técnico y genera un reporte consolidado 
con referencias.
```

### Desafío 2: Real-Time Pricing Dashboard
```
Crea un modo personalizado que:
1. Busca precios actuales de competidores
2. Calcula comparaciones
3. Genera un dashboard en Markdown
4. Se actualiza automáticamente
```

### Desafío 3: Security Intelligence
```
Crea un modo que:
1. Busca CVEs recientes
2. Analiza el código del proyecto
3. Identifica si estás afectado
4. Sugiere actualizaciones
```

## 💡 Mejores Prácticas MCP

### ✅ DO (Hacer)

1. **Usa variables de entorno para API keys**
   ```env
   TAVILY_API_KEY=your_key_here
   ```

2. **Maneja errores de red**
   ```javascript
   try {
     const result = await tavily.search(query);
   } catch (error) {
     // Handle gracefully
   }
   ```

3. **Limita el número de resultados**
   ```javascript
   maxResults: 5  // No sobrecargues el contexto
   ```

4. **Cita las fuentes**
   ```markdown
   Según [Fuente](url), el precio es...
   ```

5. **Cachea resultados cuando sea apropiado**

### ❌ DON'T (No Hacer)

1. **No expongas API keys en el código**
2. **No hagas búsquedas innecesarias**
3. **No confíes ciegamente en los resultados**
4. **No ignores los límites de rate**
5. **No olvides validar las respuestas**

## 🔒 Seguridad

### Protege tus API Keys

```bash
# .gitignore
.env
.env.local
*.key
secrets/
```

### Usa Secrets Management

```bash
# Para producción
export TAVILY_API_KEY=$(aws secretsmanager get-secret-value ...)
```

### Valida Inputs

```javascript
if (!isValidQuery(query)) {
  throw new Error('Invalid search query');
}
```

## 🔄 Próximos Pasos

¡Felicitaciones! Has completado todos los laboratorios del Hands-On de Bob.

**Ahora puedes:**
- ✅ Usar todos los modos de Bob efectivamente
- ✅ Crear tus propios modos personalizados
- ✅ Integrar herramientas externas con MCP
- ✅ Detectar y corregir vulnerabilidades
- ✅ Analizar y documentar código

**Continúa aprendiendo:**
- [Documentación Completa de Bob](https://bob.ibm.com/docs)
- [Marketplace de Modos](https://bob.ibm.com/marketplace)
- [MCP Protocol Spec](https://modelcontextprotocol.io)
- [Comunidad en Discord](https://discord.gg/bob-ai)

## 📚 Recursos Adicionales

### MCP
- [MCP Documentation](https://modelcontextprotocol.io/docs)
- [MCP SDK](https://github.com/modelcontextprotocol/sdk)
- [MCP Servers](https://github.com/modelcontextprotocol/servers)

### Tavily
- [Tavily Documentation](https://docs.tavily.com)
- [Tavily API Reference](https://docs.tavily.com/api-reference)
- [Tavily Pricing](https://www.tavily.com/pricing)

### Bob
- [Bob MCP Guide](https://bob.ibm.com/docs/mcp)
- [Creating MCP Servers](https://bob.ibm.com/docs/mcp/creating-servers)
- [MCP Best Practices](https://bob.ibm.com/docs/mcp/best-practices)

## 💬 ¿Preguntas?

- Pregúntale a Bob: "Explícame más sobre MCP"
- [FAQ de MCP](https://bob.ibm.com/docs/faq/mcp)
- [Discord - Canal #mcp](https://discord.gg/bob-ai)

---

<div align="center">
  <p><strong>⏱️ Tiempo estimado completado: 12 minutos</strong></p>
  <p><strong>🎉 ¡Felicitaciones! Has completado todos los laboratorios</strong></p>
  <p><a href="../README.md">← Volver al inicio</a></p>
</div>