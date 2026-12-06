# Conectar tu minero a LibrePool

LibrePool es un pool **SOLO**: si tu minero encuentra un bloque, la recompensa es tuya, sin comisiones.

## Datos de conexión

| Campo      | Valor                                        |
| ---------- | -------------------------------------------- |
| URL        | `stratum+tcp://pool.librepool.org:3333`      |
| Respaldo   | `stratum+tcp://pool.librepool.org:5555`      |
| Usuario    | `librepool.<tu_usuario>.<nombre_del_minero>` |
| Contraseña | `x` (cualquier valor sirve)                  |

El nombre del minero solo puede tener letras minúsculas, números, `-` y `_` (por ejemplo `asic-s9` o `rig-gpu-01`).

## NerdMiner

En el portal de configuración Wi‑Fi del NerdMiner:

```json
{
  "pool_url": "pool.librepool.org",
  "pool_port": "3333",
  "pool_user": "librepool.<tu_usuario>.nerdminer",
  "pool_pass": "x"
}
```

## ASIC (Antminer, Whatsminer, Bitaxe)

En la interfaz web del equipo, sección **Miner Configuration / Pools**:

- Pool 1: `stratum+tcp://pool.librepool.org:3333`
- Pool 2: `stratum+tcp://pool.librepool.org:5555`
- Worker: `librepool.<tu_usuario>.<nombre_del_minero>`
- Password: `x`

## Rig GPU

Bitcoin no se mina de forma rentable con GPU, pero puedes conectar software compatible con Stratum (SHA‑256) usando los mismos datos.

¿Falta tu equipo? [Abre un issue](https://github.com/vaccotti/LibrePool/issues/new/choose) o envía un PR mejorando esta guía.
