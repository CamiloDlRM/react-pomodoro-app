# 🍅 Pomodoro Productivity App

Una aplicación completa de productividad con **Pomodoro Timer** y **Task Manager** construida con React, Vite y Tailwind CSS.

## ✨ Características

### ⏱️ Pomodoro Timer
- **25 minutos de trabajo**, 5 minutos de descanso corto, 15 minutos de descanso largo
- Notificaciones del navegador cuando termina un pomodoro
- Contador de pomodoros completados
- Controles de play/pause/reset
- Cambio rápido entre modos (work/break/long break)

### ✅ Task Manager
- Agregar, completar y eliminar tareas
- Barra de progreso visual
- Contador de tareas completadas
- Interfaz intuitiva con hover effects

### 🎨 Interfaz
- **Dark mode** toggle (preferencia guardada)
- Diseño responsive (móvil y desktop)
- Animaciones suaves
- Colores vibrantes con gradientes

### 💾 Persistencia
- Tareas guardadas en localStorage
- Pomodoros completados guardados
- Preferencia de dark mode guardada

## 🚀 Ejecutar Localmente

```bash
# Instalar dependencias
npm install

# Modo desarrollo
npm run dev

# Build de producción
npm run build

# Preview del build
npm run preview
```

Visita: http://localhost:5173

## 🐳 Deployar en Coolify

**Configuración recomendada:**

- **Tipo**: 🐳 Dockerfile
- **Puerto**: 3000
- **Repo**: Tu repositorio de GitHub

El Dockerfile hace un build multi-stage y sirve la app con `serve`.

## 📸 Preview

La app incluye:
- Timer grande y legible
- Botones de modo (Work/Break/Long Break)
- Lista de tareas con checkbox
- Stats de productividad
- Toggle de dark mode
- Gradientes y efectos visuales

## 🛠️ Tecnologías

- **React 18** - UI library
- **Vite** - Build tool ultra rápido
- **Tailwind CSS** - Utility-first CSS
- **Lucide React** - Iconos hermosos
- **localStorage** - Persistencia del lado del cliente

## 💡 Tips de Uso

1. Activa las notificaciones para recibir alertas cuando termine un pomodoro
2. Agrega tus tareas antes de empezar un pomodoro
3. Cada 4 pomodoros, toma un descanso largo
4. Usa el dark mode para trabajar de noche sin cansar la vista

¡Enfócate, sé productivo! 🚀
