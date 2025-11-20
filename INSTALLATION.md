# INSTALACIÓN Y SETUP - QuickFitness

## 📋 Requisitos

- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Ninguna dependencia externa (vanilla JavaScript)
- Sin servidor requerido (funciona localmente)

## 🚀 Instalación Rápida

### Opción 1: Archivo Local (Recomendado)

1. **Descarga los archivos**

   ```
   QuickFitness/
   ├── index.html
   ├── assets/
   │   ├── css/styles.css
   │   └── js/
   │       ├── app.js
   │       ├── auth.js
   │       ├── data.js
   │       └── ui-manager.js
   ├── README.md
   ├── GUIA_USO.md
   └── FEATURES.md
   ```

2. **Abre index.html en tu navegador**
   - Opción A: Doble-click en el archivo
   - Opción B: Click derecho → Abrir con → Navegador
   - Opción C: Arrastra el archivo al navegador

### Opción 2: Con Servidor Local (Para Desarrollo)

Si deseas usar un servidor local:

#### Python (Python 3)

```bash
# Navega a la carpeta
cd QuickFitness

# Inicia servidor
python -m http.server 8000

# Accede a http://localhost:8000
```

#### Node.js (Si tienes instalado)

```bash
# Instala http-server globalmente
npm install -g http-server

# Navega a la carpeta y ejecuta
http-server

# Accede a http://localhost:8080
```

#### PHP

```bash
# Navega a la carpeta
cd QuickFitness

# Inicia servidor
php -S localhost:8000

# Accede a http://localhost:8000
```

### Opción 3: Git Clone (Si está en repositorio)

```bash
git clone https://github.com/tu-usuario/QuickFitness.git
cd QuickFitness
# Abre index.html en navegador
```

## ✅ Verificación de Instalación

### Checklist de Funcionalidad

- [ ] Página carga correctamente
- [ ] Puedes ver la pantalla de autenticación
- [ ] Puedes registrarte (sin dejar campos vacíos)
- [ ] Puedes iniciar como invitado
- [ ] Ves el menú principal después de login
- [ ] Puedes seleccionar objetivos
- [ ] Puedes seleccionar una rutina
- [ ] El temporizador funciona
- [ ] Avanzas entre ejercicios
- [ ] Ves el resumen de finalización
- [ ] Las estadísticas se actualizan (si registrado)

### Solución de Problemas

#### "Página en blanco"

```
Posibles causas:
1. Ruta de archivos incorrecta
   → Verifica que los archivos estén en las carpetas correctas

2. JavaScript deshabilitado
   → Ve a Configuración del navegador y habilita JS

3. CORS error (si usas servidor)
   → Abre la consola (F12) y verifica los errores
   → Intenta con un servidor local
```

#### "Los scripts no cargan"

```
Solución:
1. Abre la consola (F12 → Console)
2. Busca errores 404 en los archivos
3. Verifica las rutas en index.html:
   - <script src="assets/js/data.js"></script>
   - <script src="assets/js/auth.js"></script>
   - <script src="assets/js/ui-manager.js"></script>
   - <script src="assets/js/app.js"></script>
```

#### "localStorage no funciona"

```
Soluciones:
1. Verifica que no estés en navegación privada
2. Borra caché del navegador
3. Intenta con otro navegador
4. Verifica que localStorage esté habilitado en configuración
```

#### "Temporizador no inicia"

```
Causas posibles:
1. Navegador muy antiguo (< Chrome 30)
2. JavaScript deshabilitado
3. Consola muestra errores JavaScript
   → Abre F12 para ver errores específicos
```

## 🔧 Personalización Post-Instalación

### Cambiar Nombre de la App

En `index.html`:

```html
<title>Mi Nombre - Rutinas de Ejercicio</title>
```

En `assets/js/data.js`:

```javascript
// Cambiar el emoji y nombre en la navegación
<span>⚡ Mi App de Fitness</span>
```

### Agregar Más Rutinas

En `assets/js/data.js`:

```javascript
const workoutDatabase = {
  nuevaCategoria: [
    {
      id: 5,
      name: "Mi Rutina",
      duration: 5,
      exercises: [
        // Agregar ejercicios aquí
      ],
    },
  ],
};
```

### Cambiar Duración de Ejercicios

En `assets/js/data.js`, modifica `duration` y `rest`:

```javascript
{
  name: 'Mi Ejercicio',
  duration: 60,      // Segundos de ejercicio
  rest: 20,          // Segundos de descanso
  description: 'Descripción'
}
```

## 📊 Estructura de Carpetas Mínima

La aplicación requiere esta estructura mínima:

```
├── index.html                    [REQUERIDO]
└── assets/
    ├── css/
    │   └── styles.css           [REQUERIDO]
    └── js/
        ├── app.js               [REQUERIDO]
        ├── auth.js              [REQUERIDO]
        ├── data.js              [REQUERIDO]
        └── ui-manager.js        [REQUERIDO]
```

## 🌐 Despliegue en Internet

### Opción A: GitHub Pages (Gratis)

1. Crea repositorio en GitHub
2. Sube los archivos
3. Ve a Settings → Pages
4. Selecciona main branch
5. Tu app estará en `https://tu-usuario.github.io/QuickFitness`

### Opción B: Netlify (Gratis)

1. Arrastra la carpeta a https://drop.netlify.com
2. Tu app tendrá un URL único
3. Puedes conectar dominio personalizado

### Opción C: Vercel (Gratis)

1. Conéctate con GitHub
2. Importa el repositorio
3. Haz deploy automático

### Opción D: Servidor Web Propio

```bash
# Copia archivos a tu servidor
scp -r QuickFitness/ usuario@tuservidor.com:/var/www/

# Configura en nginx/apache para servir index.html
```

## 🔒 Para Producción

### Mejoras Recomendadas

1. **Minificar archivos**

   ```bash
   # Usa herramientas como:
   # - UglifyJS para JS
   # - CSSNano para CSS
   ```

2. **Optimizar imágenes** (si las agregas)

   ```bash
   # Usa ImageOptim, TinyPNG, etc
   ```

3. **Usar HTTPS**

   ```bash
   # Siempre con certificado SSL
   ```

4. **Agregar backend** (opcional)
   ```
   - Base de datos segura
   - Autenticación más robusta
   - Sincronización en la nube
   ```

## 🧪 Testing

### Tests Manuales a Ejecutar

```javascript
// 1. Test de Registro
- Datos válidos
- Email duplicado
- Contraseña corta (<6 caracteres)
- Contraseñas no coinciden

// 2. Test de Login
- Credentials correctas
- Email no existe
- Contraseña incorrecta

// 3. Test de Rutinas
- Seleccionar cada objetivo
- Completar rutina completa
- Cancelar a mitad
- Estadísticas se actualizan

// 4. Test de Responsive
- Desktop (1920x1080)
- Tablet (768x1024)
- Mobile (375x667)
```

## 📈 Monitoreo

Para ver si algo no funciona:

1. Abre la consola (F12)
2. Ve a Tab "Console"
3. Busca errores en rojo
4. Anota el error y su línea
5. Revisa el código fuente

## ✨ Primeros Pasos Después de Instalar

1. **Crear cuenta de prueba**

   - Email: test@example.com
   - Contraseña: 123456

2. **Probar cada objetivo**

   - Completa una rutina de cada tipo

3. **Verificar estadísticas**

   - Revisa que se actualicen correctamente

4. **Probar acceso invitado**
   - Verifica que funcione sin cuenta

## 🎓 Para Developers

### Estructura de Código

```javascript
// authManager      → Maneja autenticación
// uiManager        → Maneja interfaz
// app              → Lógica principal
// workoutDatabase  → Datos de rutinas
// workoutGoals     → Configuración de objetivos
```

### Agregar Funcionalidad

Ver `FEATURES.md` para lista de posibles mejoras

## 🆘 Soporte

Si tienes problemas:

1. Verifica el `README.md`
2. Lee `GUIA_USO.md`
3. Revisa `FEATURES.md`
4. Abre consola (F12) para errores
5. Intenta con otro navegador

---

**¡Listo para entrenar! 💪**

¿Necesitas ayuda? Revisa los archivos README y GUIA_USO.
