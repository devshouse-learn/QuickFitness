# QuickFitness - Rutinas de 5 Minutos

## 🎯 Descripción General

QuickFitness es una aplicación web moderna y responsive diseñada para personas con poco tiempo. Ofrece rutinas de ejercicio personalizadas de 5 minutos basadas en tu objetivo fitness.

## ✨ Características

### 🔐 Autenticación

- **Login Normal**: Accede con tu email y contraseña
- **Registro**: Crea una cuenta para guardar tu progreso
- **Acceso como Invitado**: Prueba la app sin registrarte
- **Sistema de Estadísticas**: Sigue tu progreso (usuarios registrados)

### 🏋️ Objetivos Disponibles

1. **Bajar de Peso** (🔥)

   - Rutinas de cardio intenso
   - Ejercicios para quemar calorías rápidamente

2. **Ganar Fuerza** (💪)

   - Ejercicios de resistencia
   - Enfoque en fuerza muscular

3. **Estiramiento** (🧘)
   - Mejora de flexibilidad
   - Rutinas de relajación y recuperación

### 💪 Rutinas Personalizadas

- Duraciones de 5 minutos
- Ejercicios guiados con descripción
- Temporizadores automáticos
- Períodos de descanso incluidos
- Sonidos de notificación

### 📊 Sistema de Estadísticas

- Total de rutinas completadas
- Minutos totales de ejercicio
- Historial de entrenamientos
- Solo disponible para usuarios registrados

## 🚀 Cómo Usar

### Acceso Inicial

1. Abre `index.html` en tu navegador
2. Elige entre:
   - **Iniciar Sesión**: Si ya tienes cuenta
   - **Crear Cuenta**: Para registrarte
   - **Iniciar como Invitado**: Para probar sin cuenta

### Realizar una Rutina

1. Selecciona tu objetivo (Peso, Fuerza, Estiramiento)
2. Elige una rutina de 5 minutos
3. Sigue los ejercicios con los temporizadores
4. Descansa cuando se indica
5. ¡Completa la rutina!

### Ver Estadísticas

1. Click en "Mis Estadísticas" en el menú principal
2. Visualiza tu progreso total (solo usuarios registrados)

## 📁 Estructura del Proyecto

```
QuickFitness/
├── index.html                 # Archivo HTML principal
├── assets/
│   ├── css/
│   │   └── styles.css        # Estilos principales
│   └── js/
│       ├── app.js            # Lógica principal
│       ├── auth.js           # Sistema de autenticación
│       ├── data.js           # Base de datos de rutinas
│       └── ui-manager.js     # Gestor de interfaz
├── README.md                  # Este archivo
└── GUIA_USO.md               # Guía detallada
```

## 🎨 Características de Diseño

### Colores y Estilos

- **Primario**: Rojo vibrante (#FF6B6B) - para bajar peso
- **Secundario**: Verde turquesa (#4ECDC4) - para fuerza
- **Acento**: Verde claro (#95E1D3) - para estiramiento
- **Diseño moderno** con gradientes y sombras
- **Totalmente responsive** para móviles, tablets y escritorio

### Experiencia de Usuario

- Interfaz limpia e intuitiva
- Animaciones suaves
- Notificaciones visuales
- Temporizadores prominentes
- Progreso visual de la rutina

## 💾 Almacenamiento

La aplicación utiliza **localStorage** del navegador para:

- Guardar usuario activo
- Almacenar todos los usuarios registrados
- Mantener estadísticas personales
- Persistir datos entre sesiones

> **Nota**: Los datos se almacenan localmente en el navegador. No se envían a servidores externos.

## 🎮 Ejercicios Incluidos

### Bajar de Peso (Cardio)

- Saltos con pies juntos
- Burpees
- Rodillas al pecho
- Montañero
- Boxeo

### Ganar Fuerza

- Flexiones
- Dips en silla
- Flexiones en diamante
- Planchas laterales
- Estiramiento

### Estiramiento

- Estiramiento hacia adelante
- Estiramiento lateral
- Rotación de hombros
- Flexión de caderas
- Respiración profunda

## 🔧 Personalización

### Agregar Nuevas Rutinas

Edita `assets/js/data.js` y añade rutinas en `workoutDatabase`:

```javascript
{
  id: 4,
  name: 'Mi Nueva Rutina',
  duration: 5,
  exercises: [
    {
      name: 'Nombre del ejercicio',
      duration: 45,
      rest: 15,
      description: 'Descripción del ejercicio'
    }
  ]
}
```

### Cambiar Colores

En `assets/css/styles.css`, modifica las variables:

```css
:root {
  --primary-color: #ff6b6b;
  --secondary-color: #4ecdc4;
  --accent-color: #95e1d3;
}
```

## 📱 Compatibilidad

- ✅ Chrome/Chromium
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ✅ Navegadores móviles
- ✅ Tablets

## 🎯 Próximas Mejoras Posibles

- [ ] Sincronización en la nube
- [ ] Rutinas personalizadas por usuario
- [ ] Histórico detallado de entrenamientos
- [ ] Recordatorios de ejercicio
- [ ] Integración con sensores de actividad
- [ ] Comunidad de usuarios
- [ ] Logros y badges
- [ ] Diferentes niveles de dificultad

## 🐛 Solución de Problemas

### Los datos no se guardan

- Verifica que localStorage esté habilitado en tu navegador
- Limpia el caché si hay problemas

### La app no carga

- Verifica que todos los archivos estén en las carpetas correctas
- Abre el navegador en modo desarrollador (F12) para ver errores

### Los temporizadores no funcionan

- Asegúrate de estar usando un navegador moderno
- Verifica que JavaScript esté habilitado

## 📄 Licencia

Esta aplicación es de código abierto y está disponible para uso personal y educativo.

## 👨‍💻 Créditos

Desarrollado como una herramienta de fitness moderna para personas ocupadas.

---

¡Disfruta tu rutina de ejercicios! 🏃‍♂️⚡
