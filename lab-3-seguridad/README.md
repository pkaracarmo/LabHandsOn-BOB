# 🛡️ LAB 3: IBM Bob el Guardián - Seguridad

> **📖 IMPORTANTE:** Para una mejor experiencia de lectura, activa el **Markdown Preview**:
> - Presiona `Cmd + Shift + V` (Mac) o `Ctrl + Shift + V` (Windows/Linux)
> - O haz clic derecho en este archivo y selecciona "Open Preview"

![Security Banner](../assets/lab3_bob.png)

**Duración:** 10 minutos  
**Dificultad:** ⭐⭐ Intermedio  
**Modo de IBM Bob:** Ask Mode (❓)

## 🎯 Objetivos de Aprendizaje

Al finalizar este laboratorio, serás capaz de:
- ✅ Usar IBM Bob para detectar vulnerabilidades de seguridad automáticamente
- ✅ Entender los iconos de seguridad que IBM Bob muestra en el código
- ✅ Obtener sugerencias de remediación con código corregido
- ✅ Generar reportes de seguridad profesionales

## 🤔 ¿Qué es IBM Bob el Guardián?

IBM Bob tiene capacidades integradas de **análisis de seguridad** que detectan vulnerabilidades automáticamente mientras escribes código. Es como tener un experto en seguridad revisando tu código en tiempo real.

### 💡 ¿Qué Detecta IBM Bob?

- 🔴 **Vulnerabilidades críticas:** Hardcoded secrets, SQL injection, code injection
- 🟡 **Problemas de seguridad:** Falta de validación, exposición de datos sensibles
- 🟠 **Malas prácticas:** Passwords sin hash, tokens sin expiración
- 🔵 **Mejoras recomendadas:** Soft deletes, rate limiting, logging seguro

### 🎯 Cómo Funciona la Detección de IBM Bob

**IBM Bob analiza tu código en tiempo real** y detecta vulnerabilidades automáticamente basándose en:
- Patrones de código inseguro
- Hardcoded secrets y credenciales
- Falta de validación y sanitización
- Exposición de datos sensibles
- Malas prácticas de seguridad

**💡 Importante:** Los comentarios `🛡️ VULNERABILIDAD #X` en el código son **educativos** para ayudarte a identificar cada problema. IBM Bob detecta las vulnerabilidades por el **código real**, no por los comentarios.

## 🔍 Los Iconos de IBM Bob

IBM Bob muestra **2 tipos de iconos** a la izquierda del código:

![Iconos de Bob](../assets/iconos_bob.png)

| Icono | Significado | Cuándo Aparece |
|-------|-------------|----------------|
| 🪖 **Casco de IBM Bob** | Sugerencia o acción de IBM Bob | Code review, bugs, mejoras de código |
| 🛡️ **Escudo** | Vulnerabilidad de seguridad | Security scan, problemas de seguridad |

**En este laboratorio verás ambos tipos de iconos:**

## 🚀 Ejercicio Práctico

### Escenario: Auditoría de Seguridad

Vamos a analizar código vulnerable intencionalmente para aprender a detectar problemas de seguridad.

### Paso 1: Activar Ask Mode

**Cambia a Ask Mode:**
- Haz clic en el selector de modos de IBM Bob (parte superior derecha)
- Selecciona **❓ Ask Mode**
- Verifica en la barra de estado: `❓ Ask`

### Paso 2: Analizar Código Vulnerable

Abre el archivo `codigo-vulnerable/authController-vulnerable.js` y observa:
- Los comentarios `🛡️ VULNERABILIDAD #X` que marcan las 15 vulnerabilidades de seguridad
- Los comentarios `🪖` que marcan problemas de calidad de código
- Los iconos de IBM Bob (🛡️ escudo y 🪖 casco) que aparecen en el código
- El código vulnerable y con problemas de calidad que IBM Bob detecta

**Pídele a IBM Bob en Ask Mode:**

```
Analiza el archivo lab-3-seguridad/codigo-vulnerable/authController-vulnerable.js

Identifica todas las vulnerabilidades de seguridad y proporciona:
1. Nombre y número de cada vulnerabilidad
2. Nivel de severidad (CRÍTICA, ALTA, MEDIA, BAJA)
3. Descripción del problema
4. Impacto potencial
5. Código corregido

Organiza por severidad.
```

## 🎉 Lo Que Acabas de Lograr

En 10 minutos, usaste IBM Bob para:
1. ✅ Detectar vulnerabilidades y problemas de código automáticamente
2. ✅ Entender los iconos de seguridad y calidad de IBM Bob
3. ✅ Explorar vulnerabilidades con sus detalles y severidad
4. ✅ Generar un reporte de seguridad profesional

**Tiempo sin IBM Bob:** 2-3 horas de auditoría manual
**Tiempo con IBM Bob:** 10 minutos de análisis automatizado
**Ahorro:** ~90% de tiempo + mayor precisión

## 💡 Mejores Prácticas de Seguridad

### ✅ DO (Hacer)

1. **Analiza con IBM Bob antes de cada commit** - Detecta problemas temprano
2. **Valida TODOS los inputs del usuario** - Previene inyecciones
3. **Usa variables de entorno para secrets** - Nunca en código fuente
4. **Implementa rate limiting** - Previene fuerza bruta
5. **Hash passwords con bcrypt** - Nunca en texto plano
6. **Usa JWT con expiración** - Tokens con tiempo limitado
7. **Implementa autorización** - Verifica permisos siempre
8. **Soft delete en producción** - Permite recuperación
9. **Revisa los iconos de IBM Bob regularmente** - Mantén código seguro
10. **Mantén dependencias actualizadas** - Parches de seguridad

### ❌ DON'T (No Hacer)

1. **No hardcodees secrets** - Usa .env y .gitignore
2. **No expongas errores internos** - Mensajes genéricos al cliente
3. **No confíes en datos del cliente** - Valida y sanitiza siempre
4. **No ignores los iconos de IBM Bob** - Son alertas importantes
5. **No uses algoritmos débiles** - bcrypt, no comparación directa
6. **No almacenes passwords en texto plano** - Siempre hasheados
7. **No reveles si usuarios existen** - Mensajes genéricos
8. **No permitas mass assignment** - Whitelist de campos
9. **No logees datos sensibles** - Passwords, tokens, PII
10. **No olvides rate limiting** - Protege endpoints críticos



## 🔄 Próximos Pasos

¡Excelente trabajo! Ahora sabes cómo usar IBM Bob para detectar y corregir vulnerabilidades.

**Continúa con:** [LAB 4: Crea tu Propio IBM Bob - Modo Personalizado](../lab-4-modo-personalizado/README.md)

En el siguiente laboratorio, aprenderás a crear tu propio modo especializado de IBM Bob.

## 📚 Recursos Adicionales

- [Documentación Oficial de IBM Bob](https://bob.ibm.com/docs/ide)
- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [CWE Top 25](https://cwe.mitre.org/top25/)
- [CVE Database](https://cve.mitre.org/)

## 💬 ¿Preguntas?

¿Necesitas ayuda con este laboratorio? Contacta a nuestros expertos:

- **Rodrigo Seguel:** [rseguel@cl.ibm.com](mailto:rseguel@cl.ibm.com)
- **Pedro Kara:** [pkara@ibm.com](mailto:pkara@ibm.com)
- **Luis Reyes:** [luisreyes@ibm.com](mailto:luisreyes@ibm.com)

---

<div align="center">
  <p><strong>⏱️ Tiempo estimado completado: 10 minutos</strong></p>
  <p>Continúa con el <a href="../lab-4-modo-personalizado/README.md">LAB 4 →</a></p>
</div>