# 🤖 Bob Hands-On Lab - Descubre el Futuro del Desarrollo con IA

> **📖 IMPORTANTE:** Para una mejor experiencia de lectura, activa el **Markdown Preview**:
> - Presiona `Cmd + Shift + V` (Mac) o `Ctrl + Shift + V` (Windows/Linux)
> - O haz clic derecho en este archivo y selecciona "Open Preview"
> - Esto te permitirá ver las imágenes, diagramas y formato correctamente

![Bob Banner](./assets/bob-banner.png)

Bienvenido al laboratorio práctico de **IBM Bob**, el asistente de IA que revoluciona la forma en que desarrollamos software. En este hands-on de 60 minutos, descubrirás por qué Bob se destaca de la competencia y cómo puede transformar tu flujo de trabajo.

## 🎯 ¿Qué Aprenderás?

- ✅ Usar los **modos especializados** de Bob para diferentes tareas
- ✅ Analizar código y generar documentación automáticamente
- ✅ Detectar vulnerabilidades de seguridad en tu código
- ✅ **Crear tu propio modo personalizado** de Bob
- ✅ Integrar herramientas externas con **MCP (Model Context Protocol)**
- ✅ Comparar Bob con otras herramientas de IA (Cursor, GitHub Copilot, Claude Code)

## ⚡ Quick Start (10 minutos)

### Requisitos Previos
- IDE de Bob instalada
- Node.js 18+ (para algunos ejemplos)
- Python 3.8+ (para ejemplos de seguridad)

### Configuración de Bob

1. **Abrir la IDE de Bob:**
   - Inicia la aplicación de Bob en tu sistema
   - La IDE de Bob viene con todas las funcionalidades integradas

2. **Configurar tu API Key (si es necesario):**
   - Abre la configuración (Cmd/Ctrl + ,)
   - Busca "API Key"
   - Ingresa tu API key de IBM si se solicita

3. **Verificar instalación:**
   - Abre un proyecto o carpeta
   - Presiona `Cmd/Ctrl + Shift + I` para abrir el chat de Bob
   - Deberías ver la interfaz de Bob lista para usar

![Instalación de Bob](./assets/bob-installation.png)

## 🧪 Laboratorios

### 📚 [LAB 1: Conociendo a Bob - Ask Mode](./lab-1-ask-mode/README.md)
**Duración:** 8 minutos  
**Objetivo:** Aprende a usar Bob para analizar código y generar documentación

**Lo que harás:**
- Analizar la arquitectura de un proyecto existente
- Hacer preguntas inteligentes sobre el código
- Generar documentación automática

### 🎭 [LAB 2: El Poder de los Modos](./lab-2-modos-existentes/README.md)
**Duración:** 12 minutos  
**Objetivo:** Experimenta con los diferentes modos especializados de Bob

**Lo que harás:**
- **Code Mode:** Implementar una nueva funcionalidad
- **Plan Mode:** Diseñar una solución arquitectónica
- **Orchestrator:** Revisar cambios y detectar problemas

### 🛡️ [LAB 3: Bob el Guardián - Seguridad](./lab-3-seguridad/README.md)
**Duración:** 10 minutos  
**Objetivo:** Detecta y corrige vulnerabilidades de seguridad

**Lo que harás:**
- Identificar vulnerabilidades comunes (SQL Injection, XSS, etc.)
- Obtener sugerencias de remediación
- Generar un reporte de seguridad

### 🚀 [LAB 4: Crea tu Propio Bob - Modo Personalizado](./lab-4-modo-personalizado/README.md)
**Duración:** 12 minutos  
**Objetivo:** Diseña y crea un modo especializado para comparación de precios

**Lo que harás:**
- Entender la estructura de un modo personalizado
- Crear el modo "Pricing Comparison Expert"
- Probar tu modo en acción
- Publicar en el marketplace (opcional)

### 🔌 [LAB 5: Conecta Bob al Mundo - MCP con Tavily](./lab-5-mcp-tavily/README.md)
**Duración:** 12 minutos  
**Objetivo:** Integra Bob con herramientas externas usando MCP

**Lo que harás:**
- Configurar Tavily Search API
- Conectar Bob con Tavily usando MCP
- Realizar búsquedas web en tiempo real desde Bob
- Combinar MCP con modos personalizados

## 🏆 ¿Por Qué Bob es Diferente?

| Característica | Bob | Cursor | GitHub Copilot | Claude Code |
|----------------|-----|--------|----------------|-------------|
| **Modos Especializados** | ✅ Múltiples modos | ❌ | ❌ | ❌ |
| **Confirmación Paso a Paso** | ✅ Seguro | ⚠️ Limitado | ❌ | ⚠️ Limitado |
| **Modos Personalizables** | ✅ YAML simple | ❌ | ❌ | ❌ |
| **Integración MCP** | ✅ Nativa | ❌ | ❌ | ⚠️ Limitado |
| **Análisis de Seguridad** | ✅ Integrado | ⚠️ Plugins | ⚠️ Plugins | ⚠️ Limitado |
| **Control de Contexto** | ✅ Granular | ⚠️ Básico | ⚠️ Básico | ✅ Bueno |

## 💡 Casos de Uso Reales

### 🏢 Empresa de E-commerce
"Bob nos ayudó a reducir el tiempo de code review en un 40% usando el modo Code Reviewer y detectó 15 vulnerabilidades críticas antes de producción."

### 🏦 Fintech Startup
"Creamos un modo personalizado para cumplimiento PCI-DSS. Bob ahora revisa automáticamente cada PR contra nuestros estándares de seguridad."

### 🎮 Estudio de Videojuegos
"Con MCP conectamos Bob a nuestra base de datos de assets. Ahora puede buscar y sugerir recursos existentes mientras programamos."

## 📊 Cronograma del Hands-On

```
⏱️ 00-10 min: Setup & Instalación
⏱️ 10-18 min: LAB 1 - Ask Mode
⏱️ 18-30 min: LAB 2 - Modos Existentes
⏱️ 30-40 min: LAB 3 - Seguridad
⏱️ 40-52 min: LAB 4 - Modo Personalizado
⏱️ 52-60 min: LAB 5 - MCP con Tavily
⏱️ 60-65 min: Q&A y Próximos Pasos
```

## 🎓 Próximos Pasos

Después de completar este hands-on:

1. **Explora el Marketplace de Modos:**
   - Visita [Bob Marketplace](https://bob-marketplace.ibm.com)
   - Descarga modos creados por la comunidad
   - Comparte tus propios modos

2. **Únete a la Comunidad:**
   - [Discord de Bob](https://discord.gg/bob-ai)
   - [GitHub Discussions](https://github.com/ibm/bob/discussions)
   - [Stack Overflow - Tag: ibm-bob](https://stackoverflow.com/questions/tagged/ibm-bob)

3. **Recursos Adicionales:**
   - [Documentación Oficial](https://bob.ibm.com/docs)
   - [Video Tutoriales](https://bob.ibm.com/tutorials)
   - [Blog de Bob](https://bob.ibm.com/blog)

4. **Certificación:**
   - Obtén tu certificación "Bob Expert"
   - [Programa de Certificación](https://bob.ibm.com/certification)

## 🆘 Soporte

¿Necesitas ayuda?
- 📧 Email: bob-support@ibm.com
- 💬 Chat en vivo: [bob.ibm.com/support](https://bob.ibm.com/support)
- 📚 FAQ: [bob.ibm.com/faq](https://bob.ibm.com/faq)

## 📝 Feedback

Tu opinión es importante. Por favor completa nuestra encuesta de 2 minutos:
[Encuesta de Feedback](https://forms.ibm.com/bob-handson-feedback)

---

**¡Comencemos! 🚀**

Dirígete al [LAB 1: Ask Mode](./lab-1-ask-mode/README.md) para comenzar tu viaje con Bob.

---

<div align="center">
  <p>Hecho con ❤️ por el equipo de IBM Bob</p>
  <p>© 2026 IBM Corporation</p>
</div>