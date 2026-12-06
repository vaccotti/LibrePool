<p align="center">
  <img src="https://4tsix0yujj.ufs.sh/f/2vMRHqOYUHc0TYRR4v5OC5NA8gnBVpXH1xYGvSUuPebwsFoR" alt="LibrePool" width="120" />
</p>

<h1 align="center"><span>Libre</span>Pool</h1>

<p align="center"><em>Minería libre para mineros libres.</em></p>

<p align="center">
  <a href="https://github.com/vaccotti/LibrePool/actions/workflows/ci.yml"><img src="https://github.com/vaccotti/LibrePool/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
</p>

LibrePool es un pool de minería de Bitcoin **SOLO**, sin tasas ni comisiones, pensado para Latinoamérica. Este repositorio contiene el **panel web** donde cada minero gestiona su cuenta, conecta sus equipos y sigue sus estadísticas y las de la red.

> **Estado:** el panel funciona en **modo demo** (usuarios y datos de mineros simulados). Los datos de la red Bitcoin (precio, dificultad, hashrate, último bloque) son reales y vienen de [mempool.space](https://mempool.space). El backend del pool aún no forma parte de este repositorio.

## Funcionalidades

- Acceso con correo y contraseña, registro y recuperación de contraseña (simulados).
- Autenticación en dos pasos (TOTP) compatible con Google Authenticator, Authy, etc.
- Dashboard con hashrate, mineros activos, consumo eléctrico y estadísticas de bloques.
- Datos en vivo de la red Bitcoin.
- Alta de mineros y generación de la configuración Stratum para NerdMiner, ASIC y GPU.

## Empezar

Requisitos: [Node.js](https://nodejs.org) 22 o superior (22.22.2+, 24.15+ o 26+).

```bash
git clone https://github.com/vaccotti/LibrePool.git
cd LibrePool
npm install
npm run dev
```

Abrí http://localhost:5173 para ver la portada. Entrá en **Panel demo** con estas credenciales:

| Correo             | Contraseña | Código 2FA |
| ------------------ | ---------- | ---------- |
| `user@example.com` | `password` | `123456`   |

## Scripts

| Comando           | Qué hace                                       |
| ----------------- | ---------------------------------------------- |
| `npm run dev`     | Servidor de desarrollo con recarga en caliente |
| `npm run build`   | Compila la versión de producción en `dist/`    |
| `npm run preview` | Sirve localmente la versión compilada          |
| `npm test`        | Ejecuta los tests                              |
| `npm run lint`    | Revisa el código con ESLint                    |
| `npm run format`  | Formatea el código con Prettier                |
| `npm run check`   | Todo lo anterior: lo mismo que corre la CI     |

## Configuración

Copia `.env.example` como `.env.local` para cambiar el host Stratum, los puertos o la API de mempool (por ejemplo, para usar tu propio nodo).

## Estructura

```
src/
├── components/            Componentes de la interfaz
│   └── experimental/      Componentes aún sin usar
├── utils/                 Formatos, API de mempool, 2FA, datos simulados
├── config.js              URLs, puertos, enlaces y modo demo
└── main.jsx               Punto de entrada
docs/                      Guías para mineros
```

## Hoja de ruta

- [ ] Backend real: autenticación, cuentas y persistencia de mineros.
- [ ] Estadísticas reales del pool vía API del servidor Stratum.
- [ ] Guías de conexión por modelo de equipo.
- [x] Portada pública en modo oscuro y adaptable a móviles.
- [ ] Traducción al portugués e inglés.

## Contribuir

¡Las contribuciones son bienvenidas! Lee la [guía de contribución](CONTRIBUTING.md) y el [código de conducta](CODE_OF_CONDUCT.md). Para conectar tu equipo, mira [docs/conectar-minero.md](docs/conectar-minero.md).

## Comunidad

- Web: https://thehomemining.club
- Telegram: https://t.me/librepool
- Reportar una vulnerabilidad: [reporte privado en GitHub](https://github.com/vaccotti/LibrePool/security/advisories/new) (ver [SECURITY.md](SECURITY.md))

## Licencia

LibrePool es software libre bajo la licencia [GNU AGPL v3.0 o posterior](LICENSE).

Puedes usarlo, estudiarlo, modificarlo y redistribuirlo. Si publicas una versión modificada, también si la ofreces como servicio web, debes compartir su código fuente con la misma licencia. Así las mejoras vuelven siempre a la comunidad.
