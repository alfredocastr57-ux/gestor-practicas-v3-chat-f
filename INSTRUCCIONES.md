# Gestor de Prácticas de Laboratorio + Chat

Proyecto con dos partes:
- **Gestor de prácticas:** registro y visualización de prácticas (React + LocalStorage)
- **Chat en tiempo real:** misma lógica del chat NGN que ya funciona (Socket.IO)

---

## PASO 1: Instalar el servidor

```
cd server
npm install
```

## PASO 2: Instalar el cliente

```
cd client
npm install
```

## PASO 3: Arrancar el servidor

En una terminal:
```
cd server
npm run dev
```

Verás:
```
Servidor de chat activo en http://localhost:4000
Para usarlo en otra computadora, utiliza la IP local del equipo servidor.
```

## PASO 4: Arrancar el cliente

En otra terminal:
```
cd client
npm run dev
```

Verás:
```
  ➜  Local:   http://localhost:5173/
  ➜  Network: http://192.168.x.x:5173/
```

---

## Uso en UNA SOLA computadora

Abre `http://localhost:5173` en varias pestañas del navegador.

---

## Uso entre VARIAS computadoras

### 1. Obtén la IP del equipo servidor

- **Windows:** `ipconfig` (buscar IPv4)
- **Linux/Kali:** `hostname -I`

Ejemplo: `192.168.1.25`

### 2. Edita la línea 13 de `client/src/components/Chat.jsx`

Cambia:
```javascript
const socket = io("http://localhost:4000");
```

Por:
```javascript
const socket = io("http://192.168.1.25:4000");
```

(usa la IP que obtuviste en el paso 1)

### 3. Abre el firewall del servidor

**Windows (PowerShell como Administrador):**
```
New-NetFirewallRule -DisplayName "Chat 4000" -Direction Inbound -Protocol TCP -LocalPort 4000 -Action Allow
New-NetFirewallRule -DisplayName "Vite 5173" -Direction Inbound -Protocol TCP -LocalPort 5173 -Action Allow
```

**Linux/Kali:**
```
sudo ufw allow 4000/tcp
sudo ufw allow 5173/tcp
```

### 4. Reinicia el cliente

```
npm run dev
```

### 5. Desde las otras computadoras

Abre en el navegador:
```
http://192.168.1.25:5173
```

---

## Verificación rápida

Desde otra PC, prueba estos pasos en orden:

| Prueba | Comando / URL | Resultado esperado |
|--------|---------------|--------------------|
| 1. ¿Hay red? | `ping 192.168.1.25` | Debe responder |
| 2. ¿Servidor accesible? | `http://192.168.1.25:4000` en navegador | "Servidor de chat... funcionando correctamente" |
| 3. ¿Frontend accesible? | `http://192.168.1.25:5173` en navegador | Carga la app del gestor |

Si falla la prueba 2 → firewall del servidor.
Si falla la prueba 3 → Vite no está corriendo con `host: 0.0.0.0` (ya está configurado).

---

## ¿Qué cambió respecto a la versión anterior?

Se aplicó **exactamente la misma lógica** del chat NGN que ya funciona:
- Servidor en **ES Modules** (`import`/`export`) y puerto **4000**
- Eventos `enviar-mensaje`, `recibir-mensaje`, `mensaje-sistema`
- Campos: `usuario`, `equipo`, `texto`, `fecha`
- Conexión directa con `io("http://localhost:4000")` (cambiable a IP)
- Sin detección automática que pudiera fallar

El gestor de prácticas (formulario, tarjetas, modal, LocalStorage) sigue funcionando igual.
