# 🛡️ LAB 3: Bob el Guardián - Seguridad

![Security Banner](../assets/lab3-security.png)

**Duración:** 10 minutos  
**Dificultad:** ⭐⭐ Intermedio  
**Modo de Bob:** Code Reviewer (👁️)

## 🎯 Objetivos de Aprendizaje

Al finalizar este laboratorio, serás capaz de:
- ✅ Usar Bob para detectar vulnerabilidades de seguridad
- ✅ Identificar los tipos más comunes de vulnerabilidades (OWASP Top 10)
- ✅ Obtener sugerencias de remediación automáticas
- ✅ Generar reportes de seguridad
- ✅ Comparar Bob con herramientas de seguridad tradicionales

## 🔒 ¿Por Qué la Seguridad es Crítica?

Según el **OWASP Top 10 2021**, las vulnerabilidades más comunes son:

1. 🔴 **Broken Access Control** - Control de acceso roto
2. 🔴 **Cryptographic Failures** - Fallas criptográficas
3. 🔴 **Injection** - Inyección SQL, NoSQL, etc.
4. 🔴 **Insecure Design** - Diseño inseguro
5. 🔴 **Security Misconfiguration** - Configuración incorrecta
6. 🔴 **Vulnerable Components** - Componentes vulnerables
7. 🔴 **Authentication Failures** - Fallas de autenticación
8. 🔴 **Data Integrity Failures** - Fallas de integridad
9. 🔴 **Logging Failures** - Fallas de logging
10. 🔴 **SSRF** - Server-Side Request Forgery

### 💰 Costo de las Vulnerabilidades

- **Promedio de costo de una brecha de datos:** $4.35 millones USD
- **Tiempo promedio para detectar una brecha:** 287 días
- **Tiempo promedio para contener una brecha:** 80 días

**Bob puede ayudarte a detectar vulnerabilidades ANTES de que lleguen a producción.**

## 🚀 Ejercicio Práctico

### Escenario: Auditoría de Seguridad de la API

Vamos a analizar el código de nuestra API de e-commerce que creamos en los labs anteriores. Este código tiene **vulnerabilidades intencionales** para que aprendas a detectarlas.

### Paso 1: Activar Code Reviewer Mode

**1. Cambia a Code Reviewer Mode:**
```
Cmd/Ctrl + Shift + P → Bob: Switch Mode → 👁️ Code Reviewer
```

![Activar Code Reviewer](../assets/lab3-activate-reviewer.png)

**2. Verifica que estás en el modo correcto:**
- Mira la esquina inferior derecha: `👁️ Code Reviewer`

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

## 📊 Comparación con Herramientas Tradicionales

| Característica | Bob | Snyk | SonarQube | GitHub Security |
|----------------|-----|------|-----------|-----------------|
| **Análisis en tiempo real** | ✅ Mientras codificas | ⚠️ CI/CD | ⚠️ CI/CD | ⚠️ CI/CD |
| **Explicaciones contextuales** | ✅ Detalladas | ⚠️ Básicas | ⚠️ Básicas | ⚠️ Básicas |
| **Código de remediación** | ✅ Automático | ⚠️ Sugerencias | ⚠️ Sugerencias | ❌ |
| **Análisis de diseño** | ✅ Con Plan Mode | ❌ | ❌ | ❌ |
| **Integración con desarrollo** | ✅ Nativa en IDE | ⚠️ Separada | ⚠️ Separada | ⚠️ Separada |
| **Costo** | ✅ Incluido | 💰 Pago | 💰 Pago | ✅ Gratis básico |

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

### Resumen por Severidad

```
🔴 CRÍTICO: 3 vulnerabilidades
├─ Hardcoded credentials
├─ No input validation
└─ User enumeration

🟡 ALTO: 3 vulnerabilidades
├─ No rate limiting
├─ Information disclosure
└─ No token invalidation

🟢 MEDIO: 2 vulnerabilidades
├─ Weak error handling
└─ Missing security headers

🔵 BAJO: 1 vulnerabilidad
└─ Verbose logging
```

## 💡 Mejores Prácticas de Seguridad

### ✅ DO (Hacer)

1. **Usa Code Reviewer antes de cada commit**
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