# Tienda online Wizard Tech

Tienda en linea para Wizard Tech 

## Descripción del Proyecto
Aplicación web de comercio electrónico desarrollada como proyecto práctico de **React**. Permite a los usuarios explorar un catálogo de productos, usamos "mock" para simular una API, ademas .map como metodo para mostrar la lista de productos de forma dinamica

## Tecnologías Utilizadas
* **React** – Librería principal para la construcción de la interfaz de usuario basada en componentes.
* **Vite** – Entorno de desarrollo y empaquetador rápido.
* **JavaScript (ES6+)** – Lógica de la aplicación y manejo de datos.
* **HTML5 & CSS3** – Estructura semántica y estilos de la aplicación.

## Instalación y Ejecución Local

Sigue estos pasos para clonar y correr el proyecto en tu computadora:

1. **Clonar el repositorio:**

   ```bash
   git clone (https://github.com/alan8723/e-comerce-wizard-tech.git)
   ```

2. **Instalar dependencias:**

   ```bash
   npm install
   ```

3. **Ejecutar la aplicación:**

   ```bash
   npm run dev
   ```

## Estructura del Proyecto

```
e-comerce-wizard-tech/
├── public/              # Archivos estáticos (imágenes, favicon, etc.)
├── src/
│   ├── components/      # Componentes reutilizables de React
│   ├── App.jsx          # Componente principal de la aplicación
│   └── main.jsx         # Punto de entrada de la aplicación
│   └── mock/            # Simulamos una API
|   |__ Hocks/           # Custom hoocks reutilizables
├── index.html           # Plantilla HTML principal
├── package.json         # Dependencias y scripts del proyecto
├── vite.config.js       # Configuración de Vite
└── README.md            # Este archivo
```