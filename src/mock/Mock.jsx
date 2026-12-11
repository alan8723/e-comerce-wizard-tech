const productos = [
  {
    id: 1,
    categoria: "Repuestos",
    titulo: "Módulo Display OLED Samsung",
    descripcion: "Repuesto calidad original con marco incluido y garantía de instalación.",
    precio: 45000,
    imagen: "https://images.unsplash.com/photo-1597740985671-2a8a3b80502e?w=500&q=80"
  },
  {
    id: 2,
    categoria: "Accesorios",
    titulo: "Cargador Rápido 35W USB-C",
    descripcion: "Carga súper rápida compatible con múltiples dispositivos. Incluye cable reforzado.",
    precio: 18500,
    imagen: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=500&q=80"
  },
  {
    id: 3,
    categoria: "Accesorios",
    titulo: "Auriculares Bluetooth In-Ear",
    descripcion: "Estuche de carga magnético, cancelación pasiva de ruido y 24hs de autonomía.",
    precio: 24000,
    imagen: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500&q=80"
  },
  {
    id: 4,
    categoria: "Repuestos",
    titulo: "Batería Interna Alta Capacidad",
    descripcion: "Celda de ion-litio de larga duración con adhesivos de montaje incluidos.",
    precio: 22000,
    imagen: "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=500&q=80"
  },
  {
    id: 5,
    categoria: "Servicio Técnico",
    titulo: "Limpieza Interna",
    descripcion: "Mantenimiento preventivo completo, limpieza ultrasónica y optimización térmica.",
    precio: 15000,
    imagen: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=500&q=80"
  }
];

export const getProducts = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(productos);
    }, 2000);
  });
};