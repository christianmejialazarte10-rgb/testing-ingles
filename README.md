# Testing-Ingles

Aplicación web interactiva para practicar exámenes de inglés con rondas de 20 preguntas, banco de ~150 preguntas, retroalimentación instantánea y traducción al español.

Aplicación en línea: https://testing-ingles.web.app/

## Características principales

- Exámenes de práctica con rondas de 20 preguntas.
- Banco local de preguntas de gramática y lectura (aprox. 165 preguntas).
- Retroalimentación inmediata al responder cada pregunta.
- Traducción al español y explicación de la respuesta correcta.
- Historial de intentos y racha guardados en el navegador.
- Modo de repaso de preguntas falladas.
- Soporte para uso local con API Express o modo local en el navegador.

## Tecnologías utilizadas

- **Frontend:** React 19, Vite 8, Lucide React, CSS.
- **Backend local (opcional):** Node.js, Express, CORS.
- **Herramientas de desarrollo:** Concurrently, Oxlint.
- **Datos:** banco de preguntas en archivos JSON.
- **Despliegue:** Firebase Hosting (configuración en `web/`).

## Estructura del proyecto

```text
.
├── api/
│   ├── data/
│   │   ├── questions.json      # Banco de preguntas usado por la API
│   │   ├── history.json        # Historial local generado por la API
│   │   └── ...                 # Scripts/utilidades de datos
│   └── server.js               # API local (Express)
├── web/
│   ├── public/
│   ├── src/
│   │   ├── data/questions.json # Copia del banco para modo local en frontend
│   │   ├── App.jsx             # Interfaz principal
│   │   └── main.jsx            # Entrada de React
│   ├── firebase.json           # Configuración de Firebase Hosting
│   ├── package.json
│   └── vite.config.js
├── package.json                # Scripts raíz para ejecutar API + web
└── README.md
```

## Uso local

1. Instala las dependencias de la raíz y del frontend:

   ```bash
   npm install
   npm --prefix web install
   ```

2. Inicia el proyecto en modo desarrollo (API + web):

   ```bash
   npm run dev
   ```

3. Abre la URL que muestre Vite en la terminal (normalmente `http://localhost:5173`).

### Otros comandos útiles

```bash
# Compilar el frontend
npm run build

# Iniciar solo la API local
npm run start
```

## Despliegue

El frontend está preparado para desplegarse en Firebase Hosting desde la carpeta `web/`.

- URL publicada: https://testing-ingles.web.app/
- Configuración de hosting: `web/firebase.json`
- Proyecto Firebase: definido en `web/.firebaserc`

Antes de desplegar, genera la compilación del frontend:

```bash
npm --prefix web run build
```

## Nota de seguridad/configuración

- No subas claves privadas, tokens, archivos `.env` ni credenciales de servicio al repositorio.
- Revisa la configuración de Firebase y cualquier credencial antes de publicar cambios.
- El historial local (`api/data/history.json`) y los archivos de entorno deben mantenerse fuera de GitHub.
- Si se usan variables de entorno en el futuro, documenta solo nombres de variables (sin valores reales).
