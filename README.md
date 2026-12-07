<p align="center">
  <img src="public/icons/icon-192.png" width="96" alt="PHONEXA" />
</p>

<h1 align="center">PHONEXA · PWA</h1>

<p align="center"><b>Domina el Alfabeto Aeronáutico en tiempo récord.</b></p>

PHONEXA es una **Progressive Web App** para aprender y practicar el **Alfabeto Fonético Aeronáutico OACI/ICAO** (Alpha, Bravo, Charlie…). Es la versión web instalable de la app móvil hecha en React Native ([APP_MOVIL_PHONEXA](https://github.com/Leonardo-Martinez-M/APP_MOVIL_PHONEXA)): usa el mismo backend, el mismo diseño y el mismo flujo, pero corre en cualquier navegador y se puede instalar en Android, iOS y escritorio sin pasar por una tienda de apps.

![Capturas de PHONEXA](docs/screenshots.png)

## ✨ Funcionalidades

- **Registro e inicio de sesión** contra el backend de PHONEXA (token JWT guardado en el navegador).
- **Aprender el alfabeto**: carrusel de tarjetas con la letra, la palabra clave, su pronunciación, la bandera de señales y el **audio de la pronunciación**.
- **Cuestionarios y retos**: preguntas aleatorias con 30 s por pregunta, sin repetir preguntas ya vistas.
- **Rachas**: cada respuesta correcta suma a tu racha; puedes guardarla y continuarla después, o empezar de nuevo. Animaciones Lottie (🔥 / 😢) según el resultado.
- **Instalable y offline**: manifiesto web, service worker (Workbox) y caché del alfabeto, imágenes y audios para seguir estudiando sin conexión.
- Diseño *mobile‑first* con soporte para *safe areas* (notch) y `prefers-reduced-motion`.

## 🧰 Tecnologías

| Área | Herramienta |
| --- | --- |
| UI | React 19 + TypeScript |
| Build | Vite + `vite-plugin-pwa` (Workbox) |
| Navegación | React Router |
| HTTP | Axios |
| Animaciones | `lottie-react` y CSS |
| Tipografía | Montserrat Alternates (OFL) |

## 🚀 Puesta en marcha

Requisitos: **Node.js 20 o superior**.

```bash
npm install
```

```bash
cp .env.example .env
```

```bash
npm run dev
```

La app queda disponible en `http://localhost:5173`.

### Scripts

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo con recarga en caliente |
| `npm run build` | Verificación de tipos + build de producción en `dist/` (incluye el service worker) |
| `npm run preview` | Sirve el build de producción localmente para probar la instalación de la PWA |
| `npm run typecheck` | Solo verificación de tipos |

### Variables de entorno

| Variable | Descripción | Valor por defecto |
| --- | --- | --- |
| `VITE_API_URL` | URL base del backend de PHONEXA | `https://backend-phonexa.onrender.com` |

> El backend debe permitir peticiones **CORS** desde el dominio donde se publique la PWA.

## 📲 Instalar la app

1. Publica el contenido de `dist/` en cualquier hosting estático con **HTTPS** (Vercel, Netlify, GitHub Pages, Cloudflare Pages…). Configura el *fallback* de rutas a `index.html`.
2. Abre la URL en el móvil:
   - **Android / Chrome**: menú ⋮ → *Instalar aplicación*.
   - **iOS / Safari**: botón Compartir → *Agregar a pantalla de inicio*.

## 🗂️ Estructura

```
src/
├── api/          # Cliente HTTP, autenticación y servicios del alfabeto/quiz
├── assets/       # Imágenes y animaciones Lottie
├── components/   # Header, TabBar, menú, iconos, toast
├── constants/    # Colores y llaves de almacenamiento
├── context/      # AuthContext (sesión del usuario)
├── screens/      # Splash, Welcome, Login, Register, Home, Card, Quiz, Racha, Logout
├── styles/       # Estilos globales
└── types/        # Interfaces de la API
public/
├── fonts/        # Montserrat Alternates
└── icons/        # Íconos de la PWA
```

## 🔌 API utilizada

| Método | Endpoint | Uso |
| --- | --- | --- |
| `POST` | `/users` | Registro |
| `POST` | `/auth/login` | Inicio de sesión (devuelve `access_token`) |
| `GET` | `/aeronautical-alphabet` | Lista completa del alfabeto |
| `GET` | `/aeronautical-alphabet/quiz/random` | Pregunta aleatoria del cuestionario |

## 👥 Equipo y agradecimientos

Desarrollado por **[Leonardo Martínez](https://github.com/Leonardo-Martinez-M)**, con la valiosa ayuda de mis compañeros de trabajo, que colaboraron en el desarrollo de PHONEXA:

- **[@IngEsau](https://github.com/IngEsau)**
- **[@IngGabrielGonzalez99](https://github.com/IngGabrielGonzalez99)**

¡Gracias por su apoyo! 🙌

## 📄 Licencias de terceros

La tipografía Montserrat Alternates se distribuye bajo la [SIL Open Font License](public/fonts/OFL.txt).
