# 🛡️ LAB 3: Bob el Guardián - Seguridad

> **📖 IMPORTANTE:** Para una mejor experiencia de lectura, activa el **Markdown Preview**:
> - Presiona `Cmd + Shift + V` (Mac) o `Ctrl + Shift + V` (Windows/Linux)
> - O haz clic derecho en este archivo y selecciona "Open Preview"
> - Esto te permitirá ver las imágenes, diagramas y formato correctamente

![Security Banner](../assets/lab3-security.png)

**Duración:** 10 minutos
**Dificultad:** ⭐⭐ Intermedio
**Modo de Bob:** Ask Mode (❓)

## 🎯 Objetivos de Aprendizaje

Al finalizar este laboratorio, serás capaz de:
- ✅ Usar Bob para detectar vulnerabilidades de seguridad
- ✅ Identificar los tipos más comunes de vulnerabilidades (OWASP Top 10)
- ✅ Obtener sugerencias de remediación automáticas
- ✅ Generar reportes de seguridad
- ✅ Comparar Bob con herramientas de seguridad tradicionales

## 🛡️ ¿Por Qué Este Lab es Importante?

**Escenario real:** Una startup lanza su app. 3 meses después, sufren un ataque que expone datos de 10,000 usuarios. Costo: $500,000 USD + pérdida de confianza.

**La buena noticia:** Bob puede detectar estos problemas ANTES de que lleguen a producción.

### Lo Que Aprenderás (en términos simples)

En este lab, Bob te mostrará:
1. 🔍 **Qué buscar** - Las vulnerabilidades más comunes
2. 🚨 **Por qué es peligroso** - El impacto real de cada problema
3. 🔧 **Cómo arreglarlo** - Código corregido paso a paso
4. ✅ **Cómo verificar** - Confirmar que está solucionado

**No necesitas ser experto en seguridad** - Bob te guiará en cada paso.

---

## 🔴 Las 5 Vulnerabilidades Más Comunes (Que Verás en Este Lab)

1. **🔑 Credenciales Expuestas**
   - Problema: Passwords o API keys en el código
   - Ejemplo: `const password = "admin123"`
   - Impacto: Cualquiera puede acceder a tu sistema

2. **💉 Inyección de Código**
   - Problema: No validar datos del usuario
   - Ejemplo: SQL Injection, XSS
   - Impacto: Atacantes pueden robar o modificar datos

3. **🚪 Control de Acceso Roto**
   - Problema: Usuarios acceden a datos que no deberían
   - Ejemplo: Ver perfil de otro usuario sin permiso
   - Impacto: Fuga de información privada

4. **🔓 Autenticación Débil**
   - Problema: Sistema de login inseguro
   - Ejemplo: Sin límite de intentos, tokens que no expiran
   - Impacto: Cuentas pueden ser hackeadas

5. **📢 Información Expuesta**
   - Problema: Errores revelan detalles del sistema
   - Ejemplo: Mostrar stack traces completos
   - Impacto: Atacantes aprenden cómo funciona tu sistema

**En este lab, Bob encontrará TODAS estas vulnerabilidades en nuestro código de ejemplo.**

---

## 📊 Tu Progreso en Este Lab

```mermaid
graph LR
    A[Paso 1: Activar Ask Mode] --> B[Paso 2: Analizar Código]
    B --> C[Paso 3: Ver Vulnerabilidades]
    C --> D[Paso 4: Obtener Correcciones]
    D --> E[Paso 5: Aplicar Fixes]
    E --> F[Paso 6: Generar Reporte]
    
    style A fill:#e1f5ff
    style B fill:#e1f5ff
    style C fill:#fff3e0
    style D fill:#fff3e0
    style E fill:#f1f8e9
    style F fill:#f1f8e9
```

⏱️ **Tiempo estimado por paso:** 1-2 minutos cada uno

## 🚀 Ejercicio Práctico

### Escenario: Auditoría de Seguridad de la API

Vamos a analizar el código de nuestra API de e-commerce que creamos en los labs anteriores. Este código tiene **vulnerabilidades intencionales** para que aprendas a detectarlas.

### Paso 1: Activar Ask Mode

**1. Cambia a Ask Mode:**

Haz clic en el selector de modos de Bob ubicado en la parte superior derecha de la ventana y selecciona **❓ Ask Mode**.

![Activar Ask Mode](../assets/lab3-activate-ask.png)

**2. Verifica que estás en el modo correcto:**
- Mira la barra de estado en la parte inferior de la IDE: `❓ Ask`

### Paso 2: Análisis de Seguridad del Controlador de Autenticación

El archivo `authController.js` tiene múltiples vulnerabilidades. Vamos a pedirle a Bob que las identifique.

**Abre el chat de Bob y escribe:**

```
Realiza un análisis de seguridad completo del archivo 
lab-1-ask-mode/src/controllers/authController.js

Identifica:
1. Vulnerabilidades de seguridad (OWASP Top 10)
2. Nivel de severidad (Crítico, Alto, Medio, Bajo)
3. Impacto potencial
4. Sugerencias de remediación con código
5. Referencias a mejores prácticas

Genera un reporte estructurado.
```

**🎯 Bob debería identificar estas vulnerabilidades:**

#### 🔴 CRÍTICO

**1. Hardcoded Secret Key (Línea 6)**
```javascript
const JWT_SECRET = 'my-super-secret-key-12345';
```
- **Problema:** Secret key expuesta en el código
- **Impacto:** Cualquiera puede generar tokens válidos
- **CVE Relacionado:** CWE-798 (Use of Hard-coded Credentials)

**2. No Input Validation (Línea 12)**
```javascript
const { username, email, password } = req.body;
// No validation!
```
- **Problema:** No se validan los datos de entrada
- **Impacto:** Inyección NoSQL, XSS, datos malformados
- **CVE Relacionado:** CWE-20 (Improper Input Validation)

**3. User Enumeration (Líneas 67-69)**
```javascript
if (!user) {
  return res.status(401).json({ error: 'User not found' });
}
```
- **Problema:** Revela si un usuario existe
- **Impacto:** Atacantes pueden enumerar usuarios válidos
- **CVE Relacionado:** CWE-203 (Observable Discrepancy)

#### 🟡 ALTO

**4. No Rate Limiting (Línea 60)**
```javascript
// SECURITY ISSUE: No rate limiting on login attempts
```
- **Problema:** Sin límite de intentos de login
- **Impacto:** Ataques de fuerza bruta
- **CVE Relacionado:** CWE-307 (Improper Restriction of Excessive Authentication)

**5. Exposing Internal Errors (Líneas 46-49)**
```javascript
res.status(500).json({ 
  error: 'Registration failed',
  details: error.message  // ⚠️ Expone detalles internos
});
```
- **Problema:** Expone información del sistema
- **Impacto:** Information disclosure
- **CVE Relacionado:** CWE-209 (Information Exposure Through Error Message)

**6. No Token Blacklist (Línea 177)**
```javascript
// SECURITY ISSUE: No token blacklist for logout
```
- **Problema:** Tokens no se pueden invalidar
- **Impacto:** Tokens robados siguen siendo válidos
- **CVE Relacionado:** CWE-613 (Insufficient Session Expiration)

![Security Analysis](../assets/lab3-security-analysis.png)

### Paso 3: Obtener Código de Remediación

Ahora vamos a pedirle a Bob que nos dé el código corregido.

**Pregunta a Bob:**

```
Para cada vulnerabilidad CRÍTICA que identificaste, 
proporciona el código corregido completo.

Incluye:
1. El código vulnerable (antes)
2. El código seguro (después)
3. Explicación de por qué es más seguro
4. Dependencias adicionales si son necesarias
```

**💡 Ejemplo de Remediación que Bob Proporcionará:**

#### Antes (Vulnerable):
```javascript
const JWT_SECRET = 'my-super-secret-key-12345';
```

#### Después (Seguro):
```javascript
const JWT_SECRET = process.env.JWT_SECRET;

if (!JWT_SECRET) {
  throw new Error('JWT_SECRET environment variable is required');
}
```

**Explicación:**
- ✅ Secret key en variable de entorno
- ✅ Validación al inicio de la aplicación
- ✅ No expuesta en el código fuente
- ✅ Diferente por ambiente (dev, staging, prod)

### Paso 4: Crear Archivo de Configuración Segura

Vamos a crear un archivo `.env.example` con las variables necesarias.

**Pídele a Bob:**

```
Crea un archivo .env.example con todas las variables 
de entorno necesarias para nuestra aplicación, incluyendo:

- JWT_SECRET
- DATABASE_URL
- PORT
- NODE_ENV
- Otras variables de seguridad recomendadas

Incluye comentarios explicativos para cada variable.
```

### Paso 5: Análisis de Dependencias Vulnerables

Bob también puede analizar las dependencias de tu proyecto.

**Pregunta a Bob:**

```
Analiza el archivo lab-1-ask-mode/package.json y verifica:

1. ¿Hay dependencias con vulnerabilidades conocidas?
2. ¿Hay dependencias obsoletas?
3. ¿Qué versiones deberían actualizarse?
4. ¿Hay dependencias innecesarias?

Proporciona comandos npm para actualizar.
```

### Paso 6: Generar Reporte de Seguridad

Finalmente, vamos a generar un reporte completo.

**Pídele a Bob:**

```
Genera un reporte de seguridad completo en formato Markdown 
que incluya:

1. Resumen ejecutivo
2. Lista de vulnerabilidades por severidad
3. Código vulnerable vs código seguro
4. Plan de remediación priorizado
5. Checklist de verificación
6. Referencias y recursos

Guárdalo como SECURITY_REPORT.md
```

![Security Report](../assets/lab3-security-report.png)

## 🎉 Lo Que Acabas de Lograr

En solo 10 minutos, usaste Bob para:
1. ✅ Detectar 9 vulnerabilidades de seguridad automáticamente
2. ✅ Obtener código corregido listo para aplicar
3. ✅ Generar un reporte profesional de seguridad
4. ✅ Aprender sobre las vulnerabilidades más comunes

**Tiempo estimado con herramientas tradicionales:** 2-3 horas
**Tiempo con Bob:** 10 minutos
**Ahorro:** ~90% de tiempo

---

## 💭 Reflexión: ¿Cómo Sería Esto con Otras Herramientas?

### Snyk / SonarQube
**Lo que tendrías que hacer:**
- Configurar pipeline de CI/CD
- Esperar a que el código llegue a CI/CD
- Revisar reportes en otra plataforma
- Volver al IDE para corregir
- Repetir el ciclo

**Tiempo estimado:** 2-3 horas (incluyendo configuración)

### GitHub Security Scanning
**Lo que tendrías que hacer:**
- Hacer commit y push del código
- Esperar el análisis automático
- Revisar alertas en GitHub
- Investigar cómo corregir cada problema
- Aplicar correcciones manualmente

**Tiempo estimado:** 1-2 horas

### Bob Ask Mode
**Lo que acabas de hacer:**
- Análisis en tiempo real mientras codificas
- Explicaciones detalladas de cada problema
- Código corregido automáticamente
- Todo sin salir del IDE

**Tiempo:** 10 minutos

---

**La diferencia clave de Bob:** Detecta problemas MIENTRAS codificas, no después de hacer commit.

## 🎓 Ejercicio Desafío (Opcional)

### Desafío 1: Análisis Completo de la API
```
Analiza TODOS los archivos de la API (models, controllers, routes)
y genera un reporte consolidado de seguridad.
```

### Desafío 2: Implementar Todas las Correcciones
```
1. Aplica todas las correcciones sugeridas
2. Crea tests de seguridad
3. Verifica con Bob que todo esté corregido
```

### Desafío 3: Security Checklist
```
Crea un checklist de seguridad personalizado para tu equipo
basado en las vulnerabilidades encontradas.
```

## 🎯 Vulnerabilidades Encontradas en Este Lab

### 🔴 Código Vulnerable para Análisis

El archivo `codigo-vulnerable/authController-vulnerable.js` contiene **15 vulnerabilidades intencionales** para que practiques detectarlas con Bob Ask Mode.

#### ⚠️ ADVERTENCIA

**Este código es INTENCIONALMENTE INSEGURO** y solo debe usarse con fines educativos.

❌ **NUNCA uses este código en producción**
❌ **NUNCA copies estos patrones en proyectos reales**

### 📋 Lista Completa de Vulnerabilidades

#### 🔴 CRÍTICAS (5)

1. **Hardcoded Secret Key** (Línea 7)
   - CWE-798: Use of Hard-coded Credentials
   - Severidad: CRÍTICA
   - Archivo: `authController-vulnerable.js`

2. **No Input Validation** (Línea 13)
   - CWE-20: Improper Input Validation
   - Severidad: CRÍTICA
   - Archivo: `authController-vulnerable.js`

3. **Password Sin Hash** (Línea 18)
   - CWE-256: Plaintext Storage of Password
   - Severidad: CRÍTICA
   - Archivo: `authController-vulnerable.js`

4. **Password Expuesto en Respuesta** (Línea 40)
   - CWE-200: Exposure of Sensitive Information
   - Severidad: CRÍTICA
   - Archivo: `authController-vulnerable.js`

5. **Comparación de Password Insegura** (Línea 73)
   - CWE-327: Use of Broken Cryptographic Algorithm
   - Severidad: CRÍTICA
   - Archivo: `authController-vulnerable.js`

#### 🟡 ALTAS (4)

6. **Information Disclosure en Errores** (Línea 46)
   - CWE-209: Information Exposure Through Error Message
   - Severidad: ALTA
   - Archivo: `authController-vulnerable.js`

7. **No Rate Limiting** (Línea 58)
   - CWE-307: Improper Restriction of Excessive Authentication
   - Severidad: ALTA
   - Archivo: `authController-vulnerable.js`

8. **User Enumeration** (Línea 66)
   - CWE-203: Observable Discrepancy
   - Severidad: ALTA
   - Archivo: `authController-vulnerable.js`

9. **No Authorization Check** (Línea 103)
   - CWE-862: Missing Authorization
   - Severidad: ALTA
   - Archivo: `authController-vulnerable.js`

#### 🟢 MEDIAS (4)

10. **Token Sin Expiración** (Línea 26)
    - CWE-613: Insufficient Session Expiration
    - Severidad: MEDIA
    - Archivo: `authController-vulnerable.js`

11. **Verbose Logging** (Línea 82)
    - CWE-532: Information Exposure Through Log Files
    - Severidad: MEDIA
    - Archivo: `authController-vulnerable.js`

12. **Información Interna Expuesta** (Línea 119)
    - CWE-200: Exposure of Sensitive Information
    - Severidad: MEDIA
    - Archivo: `authController-vulnerable.js`

13. **Mass Assignment** (Línea 137)
    - CWE-915: Improperly Controlled Modification
    - Severidad: MEDIA
    - Archivo: `authController-vulnerable.js`

#### 🔵 BAJAS (2)

14. **No Soft Delete** (Línea 159)
    - Severidad: BAJA
    - Archivo: `authController-vulnerable.js`

15. **No Token Blacklist** (Línea 175)
    - CWE-613: Insufficient Session Expiration
    - Severidad: BAJA
    - Archivo: `authController-vulnerable.js`

### Resumen por Severidad

```
🔴 CRÍTICO: 5 vulnerabilidades
├─ Hardcoded credentials
├─ No input validation
├─ Password sin hash
├─ Password expuesto en respuesta
└─ Comparación de password insegura

🟡 ALTO: 4 vulnerabilidades
├─ Information disclosure en errores
├─ No rate limiting
├─ User enumeration
└─ No authorization check

🟢 MEDIO: 4 vulnerabilidades
├─ Token sin expiración
├─ Verbose logging
├─ Información interna expuesta
└─ Mass assignment

🔵 BAJO: 2 vulnerabilidades
├─ No soft delete
└─ No token blacklist
```

### 🎯 Instrucciones para Analizar

**Paso 1:** Activa Ask Mode

Haz clic en el selector de modos de Bob ubicado en la parte superior derecha de la ventana y selecciona **❓ Ask Mode**.

**Paso 2:** Analiza el código vulnerable
```
Analiza el archivo lab-3-seguridad/codigo-vulnerable/authController-vulnerable.js
y identifica todas las vulnerabilidades de seguridad.

Para cada vulnerabilidad, proporciona:
1. Tipo de vulnerabilidad (CWE)
2. Nivel de severidad
3. Línea de código afectada
4. Impacto potencial
5. Código corregido
```

**Paso 3:** Verifica que Bob detecte las 15 vulnerabilidades listadas arriba.

## 💡 Mejores Prácticas de Seguridad

### ✅ DO (Hacer)

1. **Usa Ask Mode para análisis de seguridad antes de cada commit**
2. **Valida TODOS los inputs del usuario**
3. **Usa variables de entorno para secrets**
4. **Implementa rate limiting**
5. **Mantén dependencias actualizadas**
6. **Usa HTTPS en producción**
7. **Implementa logging de seguridad**
8. **Realiza auditorías regulares**

### ❌ DON'T (No Hacer)

1. **No hardcodees secrets**
2. **No expongas errores internos**
3. **No confíes en datos del cliente**
4. **No uses dependencias obsoletas**
5. **No ignores warnings de seguridad**
6. **No uses algoritmos débiles**
7. **No almacenes passwords en texto plano**
8. **No reveles información del sistema**

## 🔄 Próximos Pasos

¡Excelente trabajo! Ahora sabes cómo usar Bob para detectar y corregir vulnerabilidades de seguridad.

**Continúa con:** [LAB 4: Crea tu Propio Bob - Modo Personalizado](../lab-4-modo-personalizado/README.md)

En el siguiente laboratorio, aprenderás a crear tu propio modo especializado de Bob.

## 📚 Recursos Adicionales

- [OWASP Top 10](https://owasp.org/www-project-top-ten/)
- [CWE Top 25](https://cwe.mitre.org/top25/)
- [Bob Security Best Practices](https://bob.ibm.com/docs/security)
- [Security Checklist](https://bob.ibm.com/docs/security-checklist.pdf)
- [CVE Database](https://cve.mitre.org/)

## 💬 ¿Preguntas?

- Pregúntale a Bob: "Explícame más sobre seguridad"
- [FAQ de Seguridad](https://bob.ibm.com/docs/faq/security)
- [Discord - Canal #security](https://discord.gg/bob-ai)

---

<div align="center">
  <p><strong>⏱️ Tiempo estimado completado: 10 minutos</strong></p>
  <p>Continúa con el <a href="../lab-4-modo-personalizado/README.md">LAB 4 →</a></p>
</div>