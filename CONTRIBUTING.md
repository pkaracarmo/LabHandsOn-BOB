# 🤝 Guía de Contribución

¡Gracias por tu interés en contribuir al Hands-On Lab de IBM Bob! Este documento te guiará en el proceso.

## 📋 Tabla de Contenidos

- [Código de Conducta](#código-de-conducta)
- [Cómo Contribuir](#cómo-contribuir)
- [Reportar Problemas](#reportar-problemas)
- [Sugerir Mejoras](#sugerir-mejoras)
- [Proceso de Pull Request](#proceso-de-pull-request)
- [Guía de Estilo](#guía-de-estilo)

## 📜 Código de Conducta

Este proyecto sigue el [Código de Conducta de IBM](https://www.ibm.com/conduct/). Al participar, se espera que mantengas este código.

## 🚀 Cómo Contribuir

### Tipos de Contribuciones

Aceptamos varios tipos de contribuciones:

1. **🐛 Corrección de Errores**
   - Typos en documentación
   - Errores en código de ejemplo
   - Links rotos

2. **📚 Mejoras de Documentación**
   - Clarificar instrucciones
   - Agregar ejemplos adicionales
   - Traducir a otros idiomas

3. **✨ Nuevas Características**
   - Nuevos ejercicios
   - Nuevos modos personalizados
   - Nuevas integraciones MCP

4. **🎨 Mejoras Visuales**
   - Imágenes y diagramas
   - Mejoras de formato
   - Diseño de banners

## 🐛 Reportar Problemas

Si encuentras un problema:

1. **Verifica** que no exista un issue similar
2. **Crea un nuevo issue** con:
   - Título descriptivo
   - Descripción detallada del problema
   - Pasos para reproducir
   - Comportamiento esperado vs actual
   - Screenshots si aplica
   - Información del entorno (OS, versión de IBM Bob, etc.)

### Plantilla de Issue

```markdown
## Descripción del Problema
[Descripción clara y concisa]

## Pasos para Reproducir
1. Ir a '...'
2. Hacer click en '...'
3. Ver error

## Comportamiento Esperado
[Qué debería pasar]

## Comportamiento Actual
[Qué está pasando]

## Screenshots
[Si aplica]

## Entorno
- OS: [e.g. macOS 13.0]
- IBM Bob Version: [e.g. 1.2.3]
- Lab: [e.g. LAB 3]
```

## 💡 Sugerir Mejoras

Para sugerir mejoras:

1. **Abre un issue** con el tag `enhancement`
2. **Describe** la mejora propuesta
3. **Explica** por qué sería útil
4. **Proporciona** ejemplos si es posible

## 🔄 Proceso de Pull Request

### 1. Fork y Clone

```bash
# Fork el repositorio en GitHub
# Luego clona tu fork
git clone https://github.com/TU_USUARIO/LabHandsOnBob.git
cd LabHandsOnBob
```

### 2. Crea una Rama

```bash
# Crea una rama descriptiva
git checkout -b feature/nueva-funcionalidad
# o
git checkout -b fix/correccion-error
```

### 3. Realiza tus Cambios

- Sigue la [Guía de Estilo](#guía-de-estilo)
- Escribe mensajes de commit claros
- Prueba tus cambios

### 4. Commit

```bash
git add .
git commit -m "feat: agregar nuevo ejercicio de seguridad"
```

**Formato de Commits:**
- `feat:` Nueva funcionalidad
- `fix:` Corrección de error
- `docs:` Cambios en documentación
- `style:` Formato, typos
- `refactor:` Refactorización de código
- `test:` Agregar tests
- `chore:` Mantenimiento

### 5. Push y Pull Request

```bash
git push origin feature/nueva-funcionalidad
```

Luego crea un Pull Request en GitHub con:
- Título descriptivo
- Descripción de los cambios
- Referencias a issues relacionados
- Screenshots si aplica

### Plantilla de Pull Request

```markdown
## Descripción
[Descripción clara de los cambios]

## Tipo de Cambio
- [ ] Bug fix
- [ ] Nueva funcionalidad
- [ ] Mejora de documentación
- [ ] Cambio de estilo
- [ ] Refactorización

## Checklist
- [ ] He probado mis cambios
- [ ] He actualizado la documentación
- [ ] He seguido la guía de estilo
- [ ] Mis commits siguen el formato establecido

## Issues Relacionados
Closes #123
```

## 📝 Guía de Estilo

### Documentación (Markdown)

```markdown
# Títulos en Sentence Case

## Subtítulos También en Sentence Case

- Listas con guiones
- Consistentes en formato

**Negrita** para énfasis importante
*Cursiva* para énfasis suave

`código inline` para comandos y código

\`\`\`bash
# Bloques de código con lenguaje especificado
comando --flag
\`\`\`
```

### Código de Ejemplo

```javascript
// Usar comentarios descriptivos
// Seguir convenciones del lenguaje
// Código limpio y legible

const ejemplo = {
  propiedad: 'valor',
  // Comentar partes complejas
  metodo: function() {
    return 'resultado';
  }
};
```

### Estructura de Archivos

```
lab-X-nombre/
├── README.md           # Instrucciones principales
├── src/                # Código fuente
│   ├── ejemplo.js
│   └── ...
├── .env.example        # Variables de entorno (sin secrets)
└── .gitignore          # Ignorar archivos sensibles
```

### Nombres de Archivos

- Usar kebab-case: `mi-archivo.js`
- Descriptivos y claros
- Sin espacios ni caracteres especiales

### Imágenes

- Formato: PNG para screenshots, SVG para diagramas
- Nombres descriptivos: `lab1-activate-mode.png`
- Optimizadas para web (< 500KB)
- Alt text descriptivo en Markdown

## 🧪 Testing

Antes de enviar un PR:

1. **Prueba todos los labs** afectados
2. **Verifica los links** funcionan
3. **Revisa el formato** en GitHub preview
4. **Ejecuta el código** de ejemplo

## 📚 Recursos Adicionales

- [Documentación Oficial de IBM Bob](https://bob.ibm.com/docs/ide)
- [Markdown Guide](https://www.markdownguide.org/)
- [Conventional Commits](https://www.conventionalcommits.org/)

## 💬 ¿Preguntas?

¿Tienes preguntas? Contacta a nuestros expertos:

- **Rodrigo Seguel:** [rseguel@cl.ibm.com](mailto:rseguel@cl.ibm.com)
- **Pedro Kara:** [pkara@ibm.com](mailto:pkara@ibm.com)
- **Luis Reyes:** [luisreyes@ibm.com](mailto:luisreyes@ibm.com)

## 🙏 Agradecimientos

Gracias a todos los contribuidores que hacen este proyecto mejor

<!-- ALL-CONTRIBUTORS-LIST:START -->
<!-- Aquí se agregarán automáticamente los contribuidores -->
<!-- ALL-CONTRIBUTORS-LIST:END -->

---

<div align="center">
  <p>Hecho con ❤️ por el equipo de IBM Bob</p>
  <p>© 2026 IBM Corporation</p>
</div>