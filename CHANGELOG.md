# Cambios

## [Sin publicar]

### Seguridad

- El botón "Continuar con Google" daba acceso sin contraseña ni 2FA, incluso con el modo demo apagado. Ahora solo existe en modo demo y pasa por la verificación 2FA.
- El modo demo falla cerrado: en producción está apagado salvo `VITE_DEMO_MODE=true`, las credenciales demo solo funcionan en ese modo y se eliminan del JavaScript publicado.
- El perfil ya no muestra el 2FA como "Activada" cuando no protege la cuenta.
- El cambio de contraseña exige la contraseña actual, un mínimo de 8 caracteres y que sea distinta.
- El avatar solo acepta PNG, JPG, WebP o GIF de hasta 2 MB (se rechaza SVG).
- El logo se sirve desde el propio sitio (`public/logo.png`) en lugar de un servicio de terceros.
- Se eliminaron registros en consola de datos del perfil.

### Corregido

- La CI fallaba en Node 20: Vitest 5 y jsdom 31 requieren Node 22 o superior. Se quitó Node 20 de la matriz y se actualizó `engines`.
- Acciones de GitHub actualizadas a `actions/checkout@v5` y `actions/setup-node@v5` (Node 24).

## [0.2.0] - 2026-12-06

### Corregido

- El proyecto no compilaba: faltaban `package.json`, la configuración de build y los módulos de `src/utils/`.
- Hook `useRef` llamado después de un `return` condicional en `AnimatedChart` (rompía las reglas de React).
- División por cero en "Consumo por TH/s" y en los gráficos con un solo dato o valores en cero.
- Enlace a issues roto en el menú de perfil y guías de conexión que apuntaban a `#`.
- La verificación 2FA en la configuración aceptaba solo `123456`; ahora valida el TOTP real.

### Seguridad

- El código QR del 2FA se genera localmente; antes el secreto se enviaba a un servicio externo.
- Se dejó de imprimir en consola el secreto 2FA y los datos de registro.

### Cambiado

- Migración de Webpack (sin configurar) a Vite, React 19 y Tailwind CSS 4 instalado localmente.
- Configuración centralizada en `src/config.js` y variables de entorno (`.env.example`).
- Instrucciones de conexión unificadas en un solo componente.
- Botones y enlaces accesibles por teclado; etiquetas asociadas a los campos de formulario.
- Componentes sin uso movidos a `src/components/experimental/`.

### Agregado

- Licencia GNU AGPL v3.0 o posterior.
- ESLint, Prettier, Vitest y Testing Library, con tests de utilidades y del flujo de acceso.
- CI en GitHub Actions (lint, formato, tests y build), Dependabot, plantillas de issues y PR.
- README, guía de contribución, código de conducta y guía para conectar mineros.
