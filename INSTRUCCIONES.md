# 💝 Taller Vives Angular - Sistema de Facturación

Aplicación Angular para la gestión de facturas del Taller Vives, desarrollada con Angular 21, Tailwind CSS y DaisyUI (tema Valentine).

## 🚀 Características

- ✅ Formulario reactivo de factura con validación completa
- ✅ Gestión de líneas de factura (agregar/eliminar)
- ✅ Cálculo automático de IVA (4%, 10%, 21%)
- ✅ Totales por tipo de IVA
- ✅ Captcha matemático para verificación
- ✅ Tema Valentine de DaisyUI
- ✅ Diseño responsive con Tailwind CSS
- ✅ Navbar con logo animado
- ✅ Validaciones de formulario en tiempo real

## 📋 Requisitos Previos

- Node.js (v18 o superior)
- npm (v10 o superior)
- Angular CLI (v21 o superior)

## 🔧 Instalación

### 1. Clonar el repositorio

```bash
git clone <tu-repositorio>
cd TallerVivesAngular
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Instalar Tailwind CSS y DaisyUI (ya incluidos en package.json)

```bash
npm install -D tailwindcss postcss autoprefixer
npm install -D daisyui
```

### 4. Configuración de Tailwind CSS

El proyecto ya incluye la configuración de Tailwind. Los archivos importantes son:

- `tailwind.config.js` - Configuración de Tailwind y tema Valentine
- `src/styles.css` - Importación de Tailwind y DaisyUI

## 🏃‍♂️ Ejecutar la Aplicación

### Modo Desarrollo

```bash
npm start
```

o

```bash
ng serve
```

La aplicación estará disponible en: `http://localhost:4200/`

### Compilar para Producción

```bash
npm run build
```

Los archivos compilados estarán en el directorio `dist/`.

## 📁 Estructura del Proyecto

```
TallerVivesAngular/
├── src/
│   ├── app/
│   │   ├── factura/
│   │   │   ├── factura.ts         # Componente principal de factura
│   │   │   ├── factura.html       # Template del formulario
│   │   │   └── factura.css        # Estilos del componente
│   │   ├── navbar-daisy/
│   │   │   ├── navbar-daisy.ts    # Componente de navegación
│   │   │   ├── navbar-daisy.html  # Template del navbar
│   │   │   └── navbar-daisy.css   # Estilos del navbar
│   │   ├── services/
│   │   │   └── factura.service.ts # Servicio para grabar facturas
│   │   ├── app.ts                 # Componente raíz
│   │   ├── app.routes.ts          # Configuración de rutas
│   │   └── app.config.ts          # Configuración de la app
│   ├── styles.css                 # Estilos globales + Tailwind
│   └── index.html                 # HTML principal (tema Valentine)
├── tailwind.config.js             # Configuración de Tailwind
├── package.json
└── README.md
```

## 🎨 Tema Valentine

El proyecto utiliza el tema **Valentine** de DaisyUI, que proporciona:

- Colores rosados y suaves
- Interfaz moderna y atractiva
- Componentes prediseñados
- Modo claro optimizado

Para cambiar el tema, modifica el archivo `src/index.html`:

```html
<html lang="en" data-theme="valentine"></html>
```

Temas disponibles: `light`, `dark`, `cupcake`, `bumblebee`, `emerald`, `corporate`, `synthwave`, `retro`, `cyberpunk`, `valentine`, `halloween`, `garden`, `forest`, `aqua`, `lofi`, `pastel`, `fantasy`, `wireframe`, `black`, `luxury`, `dracula`.

## 📝 Uso de la Aplicación

### 1. Datos de la Factura

- Número de factura (formato: FAC-2024-001)
- Fecha (selector de fecha)

### 2. Datos del Cliente

- NIF/CIF (9 caracteres)
- Nombre completo
- Dirección
- Email
- Teléfono (9 dígitos)
- Código Postal (5 dígitos)
- Ciudad
- Provincia

### 3. Líneas de Factura

- Cantidad
- Descripción
- Precio unitario
- Tipo de IVA (4%, 10%, 21%)
- Botón "Agregar Línea"

### 4. Tabla de Líneas

- Muestra todas las líneas agregadas
- Cálculo automático de subtotales
- Botón para eliminar líneas

### 5. Resumen de Totales

- Base imponible por tipo de IVA
- IVA calculado por tipo
- Total general de la factura

### 6. Captcha y Envío

- Resuelve una operación matemática simple
- Botón "Guardar Factura" (requiere captcha correcto)
- Botón "Limpiar Formulario"

## 🔌 Servicio de Factura

El servicio `FacturaService` está configurado para enviar los datos a un backend Java:

```typescript
private urlServicio = 'URL_DEL_SERVICIO_JAVA/grabarfactura';
```

Para conectarlo a tu backend:

1. Abre `src/app/services/factura.service.ts`
2. Reemplaza `URL_DEL_SERVICIO_JAVA` con la URL de tu API
3. El servicio enviará un objeto `DatosFactura` con todos los datos

### Estructura del objeto enviado:

```typescript
{
  numFactura: string,
  fecha: string,
  nif: string,
  nombre: string,
  direccion: string,
  email: string,
  telefono: string,
  cp: string,
  ciudad: string,
  provincia: string,
  lineas: LineaFactura[],
  base4: number,
  iva4: number,
  base10: number,
  iva10: number,
  base21: number,
  iva21: number,
  totalFactura: number
}
```

## 🎯 Validaciones Implementadas

- **Número de factura**: Formato alfanumérico con guiones
- **NIF**: 9 caracteres alfanuméricos
- **Email**: Formato válido de correo electrónico
- **Teléfono**: 9 dígitos numéricos
- **CP**: 5 dígitos numéricos
- **Campos de texto**: Longitud mínima requerida
- **Captcha**: Verificación matemática obligatoria
- **Líneas**: Al menos una línea requerida para enviar

## 🌐 Recursos Utilizados

- [Angular](https://angular.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [DaisyUI](https://daisyui.com/)
- [HyperUI Components](https://www.hyperui.dev/)

## 🐛 Solución de Problemas

### Error: "Unknown at rule @tailwind"

- Este es solo un warning de lint, no afecta la funcionalidad
- La aplicación funcionará correctamente

### Error: "Module not found"

- Ejecuta `npm install` para instalar todas las dependencias

### La aplicación no carga

- Verifica que el puerto 4200 esté disponible
- Ejecuta `npm start` nuevamente

## 📄 Licencia

Este proyecto es parte del ejercicio académico del Taller Vives.

## 👥 Autor

Desarrollado para el curso de Angular - Primera Evaluación

---

**¡Disfruta desarrollando con Angular y Tailwind CSS!** 💝
