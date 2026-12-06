# Cómo contribuir a LibrePool

¡Gracias por querer mejorar LibrePool! Toda ayuda suma: código, diseño, traducciones, documentación o reportes de errores.

## Antes de empezar

- Busca en los [issues](https://github.com/vaccotti/LibrePool/issues) si alguien ya está trabajando en lo mismo.
- Para cambios grandes, abre primero un issue y conversemos la idea.
- Los issues marcados como `good first issue` son ideales para empezar.

## Preparar el entorno

Necesitas **Node.js 20.19 o superior** (recomendado 22, ver `.nvmrc`).

```bash
git clone https://github.com/<tu-usuario>/LibrePool.git
cd LibrePool
npm install
npm run dev
```

Abre http://localhost:5173. En modo demo el acceso es `user@example.com` / `password` y el código 2FA es `123456`.

## Flujo de trabajo

1. Haz un fork y crea una rama descriptiva: `git checkout -b arreglar-grafico-hashrate`.
2. Haz commits pequeños con mensajes claros, en presente: `Corrige división por cero en consumo por TH/s`.
3. Antes de abrir el PR ejecuta:

   ```bash
   npm run check   # lint + formato + tests + build
   ```

   Si falla el formato, `npm run format` lo corrige automáticamente.

4. Abre el Pull Request contra `main` completando la plantilla. La CI corre las mismas comprobaciones.

## Convenciones

- **Idioma**: la interfaz y la documentación están en español.
- **Componentes**: React con funciones y hooks, un componente por archivo `.jsx` en `src/components/`.
- **Lógica reutilizable**: en `src/utils/`, con su test `*.test.js` al lado.
- **Configuración** (URLs, puertos, enlaces): en `src/config.js`, nunca escrita a mano en los componentes.
- **Unidades**: hashrate en TH/s, potencia en W, porcentajes en escala 0–100.
- **Seguridad**: nunca registres en consola contraseñas, secretos 2FA ni tokens, y no envíes datos sensibles a servicios de terceros.
- `src/components/experimental/` contiene componentes que hoy no se usan; puedes reutilizarlos o proponer borrarlos.

## Reportar vulnerabilidades

No abras un issue público: usa el [reporte privado de vulnerabilidades de GitHub](https://github.com/vaccotti/LibrePool/security/advisories/new). Más detalles en [SECURITY.md](SECURITY.md).

## Licencia de las contribuciones

Al enviar un Pull Request aceptas que tu contribución se publique bajo la misma licencia del proyecto, [GNU AGPL v3.0 o posterior](LICENSE).
