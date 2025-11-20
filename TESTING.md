# PRUEBAS Y VALIDACIÓN - QuickFitness

## ✅ Checklist de Verificación

### 1️⃣ Carga de la Aplicación

- [ ] Abre `index.html` en el navegador
- [ ] La página carga sin errores
- [ ] Se ve la pantalla de autenticación
- [ ] Los colores son visibles y atractivos
- [ ] El logo "⚡ QuickFitness" aparece

### 2️⃣ Autenticación - Registro

- [ ] Click en "Regístrate aquí"
- [ ] Se muestra el formulario de registro
- [ ] Campo de nombre acepta texto
- [ ] Campo de email valida formato
- [ ] Campo de contraseña requiere 6+ caracteres
- [ ] Confirmación de contraseña debe coincidir
- [ ] Intenta registrar sin datos → error
- [ ] Intenta registrar contraseñas distintas → error
- [ ] Registro con datos válidos → success
- [ ] Se redirecciona al menú principal
- [ ] Notificación "Bienvenido [nombre]"

### 3️⃣ Autenticación - Login

- [ ] Recarga la página
- [ ] Click en "Iniciar Sesión"
- [ ] Intenta login sin datos → error
- [ ] Intenta login email inexistente → error
- [ ] Intenta login contraseña incorrecta → error
- [ ] Login con credenciales correctas → success
- [ ] Se redirecciona al menú principal
- [ ] Nombre de usuario aparece en navegación

### 4️⃣ Autenticación - Invitado

- [ ] Recarga la página
- [ ] Click "Iniciar como Invitado"
- [ ] Acceso inmediato sin registros
- [ ] Navega como "Invitado" en navegación
- [ ] Puedes completar toda la rutina

### 5️⃣ Menú Principal

- [ ] Logo y título visible
- [ ] Botón "Comenzar Rutina"
- [ ] Botón "Mis Estadísticas"
- [ ] Nombre de usuario visible (si registrado)
- [ ] Botón "Cerrar Sesión" visible

### 6️⃣ Selección de Objetivo

- [ ] Click en "Comenzar Rutina"
- [ ] Se muestran 3 tarjetas de objetivos:
  - [ ] 🔥 Bajar de Peso (rojo)
  - [ ] 💪 Ganar Fuerza (turquesa)
  - [ ] 🧘 Estiramiento (verde)
- [ ] Cada tarjeta tiene descripción
- [ ] Cada tarjeta tiene botón "Seleccionar"
- [ ] Botón "Volver" regresa al menú

### 7️⃣ Selección de Rutina

- [ ] Click en objetivo → muestra rutinas
- [ ] Se ve nombre de la rutina
- [ ] Se ve duración "⏱️ 5 minutos"
- [ ] Se ve cantidad de ejercicios
- [ ] Botón "Comenzar Rutina"
- [ ] Botón "Volver" regresa a objetivos

### 8️⃣ Ejecución de Rutina - Ejercicio 1

- [ ] Click en "Comenzar Rutina"
- [ ] Pantalla muestra:
  - [ ] "Ejercicio 1 de X"
  - [ ] Barra de progreso
  - [ ] Nombre del ejercicio
  - [ ] Descripción clara
  - [ ] Temporizador en grande
  - [ ] Información de duración y descanso
- [ ] Temporizador comienza automáticamente
- [ ] Cuenta atrás desde la duración del ejercicio
- [ ] Número disminuye cada segundo

### 9️⃣ Período de Descanso

- [ ] Se muestra "¡Descansa!"
- [ ] Temporizador muestra segundos de descanso
- [ ] Contador va de atrás para adelante
- [ ] Después del descanso pasa al siguiente

### 🔟 Ejecución de Rutina - Completa

- [ ] Todos los ejercicios se ejecutan
- [ ] Barra de progreso avanza
- [ ] Última pantalla muestra "¡Rutina Completada!"
- [ ] Muestra emoji 🎉
- [ ] Muestra nombre de la rutina
- [ ] Muestra estadísticas (minutos, ejercicios)
- [ ] Botón "Volver al Menú"

### 1️⃣1️⃣ Estadísticas (Solo Usuarios Registrados)

- [ ] Click en "Mis Estadísticas"
- [ ] Se muestra nombre de usuario
- [ ] Se muestra email
- [ ] Se muestran tarjetas de estadísticas:
  - [ ] Rutinas Completadas
  - [ ] Minutos de Ejercicio
- [ ] Números aumentan después de completar rutina
- [ ] Botón "Volver" regresa al menú

### 1️⃣2️⃣ Cancelar Rutina

- [ ] Durante ejercicio, click "Cancelar"
- [ ] Pregunta confirmación
- [ ] Si dice "OK" → vuelve al menú
- [ ] Si dice "Cancelar" → continúa rutina

### 1️⃣3️⃣ Cerrar Sesión

- [ ] Click en "Cerrar Sesión"
- [ ] Se borra sesión actual
- [ ] Vuelve a pantalla de autenticación
- [ ] Notificación "Sesión cerrada"

### 1️⃣4️⃣ Responsividad - Móvil

Abre DevTools (F12) → Device Emulation

- [ ] iPhone 12 (390x844)
  - [ ] Todo es visible
  - [ ] Botones clickeables
  - [ ] Texto legible
  - [ ] Temporizador grande
- [ ] Pixel 5 (393x851)
  - [ ] Interfaz adaptada
  - [ ] Tarjetas stacked verticalmente
- [ ] Pantalla muy pequeña (320x568)
  - [ ] Aún funcional
  - [ ] Sin overflow horizontal

### 1️⃣5️⃣ Responsividad - Tablet

- [ ] iPad (768x1024)
  - [ ] Grid de 2 columnas en objetivos
  - [ ] Interfaz equilibrada
- [ ] iPad Pro (1024x1366)
  - [ ] Grid de 2-3 columnas
  - [ ] Espaciado adecuado

### 1️⃣6️⃣ Responsividad - Desktop

- [ ] 1366x768
  - [ ] 3 tarjetas en fila
  - [ ] Interfaces claras
- [ ] 1920x1080
  - [ ] Máximo 3 columnas
  - [ ] Centrado correcto
- [ ] 2560x1440 (4K)
  - [ ] Sin distorsiones
  - [ ] Legible y proporcionado

### 1️⃣7️⃣ Persistencia de Datos

- [ ] Registra usuario
- [ ] Completa una rutina
- [ ] Recarga la página (F5)
- [ ] Sesión sigue activa
- [ ] Estadísticas se mantienen
- [ ] Click logout
- [ ] Recarga página
- [ ] Sesión terminada (pide login)

### 1️⃣8️⃣ Navegadores

Prueba en cada uno:

- [ ] **Chrome**
  - [ ] Carga correctamente
  - [ ] Todas las funciones funcionan
- [ ] **Firefox**
  - [ ] Carga correctamente
  - [ ] Temporizador funciona
  - [ ] localStorage funciona
- [ ] **Safari**
  - [ ] Diseño correcto
  - [ ] Sin errores
- [ ] **Edge**
  - [ ] Todo funcional

### 1️⃣9️⃣ Casos de Uso Específicos

**Caso 1: Usuario nuevo**

- [ ] Abre app
- [ ] Se registra
- [ ] Completa una rutina
- [ ] Ve estadísticas
- [ ] Logout
- [ ] Vuelve a entrar con mismo email
- [ ] Sus datos están ahí

**Caso 2: Usuario invitado**

- [ ] Abre app
- [ ] Entra como invitado
- [ ] Completa rutina
- [ ] Recarga página
- [ ] Invitado sigue logueado
- [ ] No hay estadísticas guardadas

**Caso 3: Cambiar objetivos**

- [ ] Empieza con Peso
- [ ] Cancela a mitad
- [ ] Elige Fuerza
- [ ] Completa Fuerza
- [ ] Ambas rutinas cuentan en estadísticas

**Caso 4: Múltiples rutinas**

- [ ] Completa 3 rutinas diferentes
- [ ] Estadísticas muestran 3 rutinas
- [ ] Total minutos correcto (15)

### 2️⃣0️⃣ Notificaciones

- [ ] Bienvenida después de login
- [ ] Error si email duplicado
- [ ] Error si contraseña < 6 caracteres
- [ ] Éxito después de registro
- [ ] "Sesión cerrada" al logout
- [ ] "Rutina completada" al final
- [ ] Todas tienen tiempo de desaparición

### 2️⃣1️⃣ Accesibilidad

- [ ] Todos los botones son clickeables
- [ ] Formularios tienen labels
- [ ] Campos de entrada son claros
- [ ] Contraste de colores es bueno
- [ ] Nada parpadea
- [ ] Fuentes son legibles

### 2️⃣2️⃣ Performance

- [ ] Página carga en < 2 segundos
- [ ] Cambios entre vistas son instantáneos
- [ ] Temporizador es preciso
- [ ] Sin lag durante ejercicio
- [ ] Sin memoria leak (consola limpia)

---

## 🐛 Reporte de Bugs

Si encuentras un problema, documenta:

1. **Descripción**: Qué sucede
2. **Pasos para reproducir**: Cómo ocurre
3. **Navegador/Sistema**: Chrome en Windows, Safari en Mac, etc
4. **Pantalla**: Móvil/Tablet/Desktop
5. **Console**: Abre F12 y copia errores

---

## ✅ Validación Final

**Todos los puntos pasaron:** ✅ Listo para producción

**Algunos puntos fallaron:**

1. Abre consola (F12)
2. Revisa los mensajes de error
3. Verifica las rutas de archivos
4. Intenta en otro navegador

---

## 📋 Resumen de Pruebas

- Total de test points: 50+
- Área de autenticación: ✅
- Área de objetivos: ✅
- Área de ejercicio: ✅
- Área de estadísticas: ✅
- Responsividad: ✅
- Cross-browser: ✅
- Persistencia: ✅

---

**Gracias por probar QuickFitness 💪⚡**

Para reportar bugs: Abre un issue en el repositorio.
