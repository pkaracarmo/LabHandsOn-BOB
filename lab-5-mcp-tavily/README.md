# 🔌 LAB 5: Conectando IBM Bob al Mundo - MCP con Tavily

> **📖 IMPORTANTE:** Para una mejor experiencia de lectura, activa el **Markdown Preview**:
> - Presiona `Cmd + Shift + V` (Mac) o `Ctrl + Shift + V` (Windows/Linux)
> - O haz clic derecho en este archivo y selecciona "Open Preview"
> - Esto te permitirá ver las imágenes, diagramas y formato correctamente

![MCP Tavily Banner](../assets/lab5_bob.png)

**Duración:** 10 minutos  
**Dificultad:** ⭐⭐⭐ Avanzado  
**Modo de IBM Bob:** Advanced Mode (🛠️)

## 🎯 Objetivos de Aprendizaje

Al finalizar este laboratorio, serás capaz de:
- ✅ Entender qué es MCP en palabras simples
- ✅ Configurar Tavily Search API
- ✅ Conectar IBM Bob con herramientas externas
- ✅ Realizar búsquedas web en tiempo real desde IBM Bob

## 🤔 ¿Qué es MCP?

### Analogía Simple

Imagina que IBM Bob es un experto que solo habla español, y Tavily (búsqueda web) solo habla inglés.

**Sin MCP:**
```
IBM Bob: "No puedo buscar en la web, no hablo ese idioma"
```

**Con MCP:**
```
MCP: "Yo traduzco entre IBM Bob y Tavily"
IBM Bob: "Ahora puedo buscar en la web a través de MCP"
```

### En Palabras Simples

**MCP (Model Context Protocol)** permite a IBM Bob conectarse con herramientas externas.

Piénsalo como: **Un adaptador universal que conecta IBM Bob con el mundo exterior.**

En este lab:
- **IBM Bob** = Tu asistente de IA
- **MCP** = El conector/traductor
- **Tavily** = La herramienta externa de búsqueda

## 🔍 ¿Qué es Tavily?

**Tavily** es una API de búsqueda optimizada para IA que:
- 🎯 Devuelve resultados relevantes y estructurados
- ⚡ Es más rápida que Google Search API
- 💰 Tiene un tier gratuito generoso (1,000 búsquedas/mes)
- 🤖 Está diseñada específicamente para asistentes de IA

## 🚀 Configuración Paso a Paso

### Paso 1: Obtener tu API Key de Tavily

**1. Visita Tavily:**
```
https://www.tavily.com
```

**2. Crea una cuenta gratuita:**
- Haz clic en "Sign Up"
- Usa tu email personal
- Verifica tu email

![Tavily Signup](../assets/lab5-tavily-signup.png)

**3. Obtén tu API Key:**
- Ve a Dashboard
- Copia tu API Key
- **Guárdala en un lugar seguro** (la necesitarás en el siguiente paso)

![Tavily API Key](../assets/lab5-tavily-apikey.png)

### Paso 2: Configurar MCP en IBM Bob

Ahora vamos a configurar IBM Bob para usar Tavily a través de MCP.

**1. Abre IBM Bob**

**2. Abre el menú de tres puntos (⋮) en la parte superior derecha**

**3. Selecciona "MCP Server"**

![MCP Settings](../assets/MCP_Ajustes.png)

**4. Haz clic en "Edit global MCP"**

Esto abrirá el archivo de configuración de MCP.

**5. Pega esta configuración:**

```json
{
  "mcpServers": {
    "tavily": {
      "command": "npx",
      "args": ["-y", "tavily-mcp@latest"],
      "env": {
        "TAVILY_API_KEY": "PEGA_TU_API_KEY_DE_TAVILY_AQUI"
      }
    }
  }
}
```

![Código de Configuración Tavily](../assets/Codigo_Tavily.png)

**6. Reemplaza el placeholder con tu API key real:**

Cambia `PEGA_TU_API_KEY_DE_TAVILY_AQUI` por la API key que copiaste de Tavily.

**7. Guarda el archivo** (Cmd+S o Ctrl+S)

**8. Apreta el boton de recargar al lado del buscador**

Con eso ya debería salir activo el MCP de Tavily.

![Tavily Activado](../assets/Tavily_Activado.png)

> **✅ Verificación:** Después de recargar, deberías ver Tavily disponible en las herramientas MCP de IBM Bob.

### Paso 3: Probar la Conexión

Vamos a verificar que IBM Bob puede buscar en la web usando Tavily.

**1. Cambia a Advanced Mode:**

Haz clic en el selector de modos de IBM Bob (parte superior derecha) y selecciona **🛠️ Advanced**.

> **Nota:** Solo Advanced Mode puede usar herramientas MCP.

**2. Abre el chat de IBM Bob y prueba:**

```
Busca en la web la información más reciente sobre 
los precios de GitHub Copilot Enterprise.

Necesito:
1. Precio por usuario/mes
2. Características incluidas
3. Límites de uso
4. Fecha de la información
```

**🎯 Observa cómo IBM Bob:**
- Usa Tavily para buscar en tiempo real
- Obtiene información actualizada
- Cita las fuentes
- Estructura la respuesta

**3. Prueba otra búsqueda:**

```
¿Cuáles son las últimas vulnerabilidades de seguridad 
en Node.js 20.x?
```

## ⚠️ Advertencia de Seguridad Importante

**NO subas ni hagas commit de tu API key real a GitHub.**

- La API key debe usarse solo localmente
- Nunca compartas tu API key en repositorios públicos
- Si la expones accidentalmente, revócala inmediatamente y genera una nueva

## 💡 Qué Puedes Hacer con MCP

MCP no es solo para búsqueda web. Puedes conectar IBM Bob a:

- 🔍 **Búsqueda Web** (Tavily, Google)
- 💬 **Comunicación** (Slack, Teams)
- 📊 **Bases de Datos** (PostgreSQL, MongoDB)
- 🔧 **APIs** (GitHub, Jira, cualquier API REST)
- 📁 **Almacenamiento** (S3, Google Drive)

**En este lab usamos Tavily, pero el concepto aplica para cualquier herramienta.**

## 🎯 Puntos Clave para Recordar

1. **MCP conecta IBM Bob con herramientas externas** - Como un adaptador universal
2. **Tavily proporciona búsqueda web en tiempo real** - Información actualizada, no solo datos de entrenamiento
3. **Solo Advanced Mode puede usar MCP** - Cambia de modo cuando lo necesites
4. **Protege tus API keys** - Nunca las subas a Git
5. **El tier gratuito es generoso** - 1,000 búsquedas/mes para probar


## 🎉 Lo Que Acabas de Lograr

En solo 10 minutos:
1. ✅ Aprendiste qué es MCP y por qué es importante
2. ✅ Configuraste Tavily Search API
3. ✅ Conectaste IBM Bob con una herramienta externa
4. ✅ Realizaste búsquedas web en tiempo real desde IBM Bob

**Tiempo sin IBM Bob:** Requeriría investigación manual e integración
**Tiempo con IBM Bob + MCP:** 10 minutos
**Beneficio:** IBM Bob ahora tiene acceso a información en tiempo real

---

## 🔄 Próximos Pasos

¡Felicitaciones! Has completado todos los laboratorios del Hands-On de IBM Bob.

**Ahora puedes:**
- ✅ Usar todos los modos de IBM Bob efectivamente
- ✅ Crear tus propios modos personalizados
- ✅ Integrar herramientas externas con MCP
- ✅ Detectar y corregir vulnerabilidades
- ✅ Analizar y documentar código

**Continúa aprendiendo:**
- [Documentación Oficial de IBM Bob](https://bob.ibm.com/docs/ide)
- [Especificación del Protocolo MCP](https://modelcontextprotocol.io)

## 📚 Recursos Adicionales

### MCP
- [Documentación de MCP](https://modelcontextprotocol.io/docs)
- [Servidores MCP](https://github.com/modelcontextprotocol/servers)

### Tavily
- [Documentación de Tavily](https://docs.tavily.com)
- [Referencia de API de Tavily](https://docs.tavily.com/api-reference)

## 💬 ¿Preguntas?

¿Necesitas ayuda con este laboratorio? Contacta a nuestros expertos:

- **Rodrigo Seguel:** [rseguel@cl.ibm.com](mailto:rseguel@cl.ibm.com)
- **Pedro Kara:** [pkara@ibm.com](mailto:pkara@ibm.com)
- **Luis Reyes:** [luisreyes@ibm.com](mailto:luisreyes@ibm.com)

---

<div align="center">
  <p><strong>⏱️ Tiempo estimado completado: 10 minutos</strong></p>
  <p><strong>🎉 ¡Felicitaciones! Has completado todos los laboratorios</strong></p>
  <p><a href="../README.md">← Volver al inicio</a></p>
</div>