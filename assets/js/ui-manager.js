// Gestor de interfaz de usuario
class UIManager {
    constructor() {
        this.currentView = 'auth';
    }

    // Mostrar/ocultar vistas
    showView(viewName) {
        document.querySelectorAll('.view').forEach(view => {
            view.classList.add('hidden');
        });

        const viewElement = document.getElementById(viewName);
        if (viewElement) {
            viewElement.classList.remove('hidden');
            this.currentView = viewName;
        }
    }

    // Mostrar notificaciones
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.classList.add('show');
        }, 10);

        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    // Renderizar objetivos en el menú
    renderGoals() {
        const container = document.getElementById('goals-container');
        if (!container) return;

        container.innerHTML = workoutGoals.map(goal => `
      <div class="goal-card" style="background-color: ${goal.color}">
        <div class="goal-emoji">${goal.emoji}</div>
        <h3>${goal.name}</h3>
        <p>${goal.description}</p>
        <button class="btn btn-secondary" onclick="app.selectGoal('${goal.id}')">
          Seleccionar
        </button>
      </div>
    `).join('');
    }

    // Renderizar rutinas
    renderWorkouts(goalId) {
        const workouts = workoutDatabase[goalId];
        const container = document.getElementById('workouts-container');
        if (!container) return;

        container.innerHTML = workouts.map(workout => `
      <div class="workout-card">
        <h3>${workout.name}</h3>
        <p class="duration">⏱️ ${workout.duration} minutos</p>
        <p class="exercises-count">${workout.exercises.length} ejercicios</p>
        <button class="btn btn-primary" onclick="app.startWorkout('${goalId}', ${workout.id})">
          Comenzar Rutina
        </button>
      </div>
    `).join('');
    }

    // Renderizar rutinas en el menú principal
    renderRoutinesMenu() {
        const container = document.getElementById('routines-container');
        if (!container) return;

        let html = '';

        // Agregar tarjetas de rutinas por categoría
        for (const [categoryId, routines] of Object.entries(workoutDatabase)) {
            routines.forEach(routine => {
                const categoryData = workoutGoals.find(g => g.id === categoryId);
                html += `
          <div class="workout-card">
            <h3>${categoryData.emoji} ${routine.name}</h3>
            <p class="duration">⏱️ ${routine.duration} minutos</p>
            <p class="exercises-count">${routine.exercises.length} ejercicios</p>
            <button class="btn btn-primary" onclick="app.startWorkout('${categoryId}', ${routine.id})">
              Comenzar
            </button>
          </div>
        `;
            });
        }

        // Agregar botón de estadísticas
        html += `
      <div class="workout-card">
        <h3>📊 Mis Estadísticas</h3>
        <p class="exercises-count">Ver tu progreso</p>
        <button class="btn btn-secondary" onclick="app.goToStats()">
          Ver Detalles
        </button>
      </div>
    `;

        container.innerHTML = html;
    }

    // Renderizar pantalla de ejercicio
    renderExercise(exercise, currentIndex, totalExercises) {
        const container = document.getElementById('exercise-display');
        if (!container) return;

        container.innerHTML = `
      <div class="exercise-header">
        <div class="progress-info">Ejercicio ${currentIndex + 1} de ${totalExercises}</div>
        <div class="progress-bar">
          <div class="progress-fill" style="width: ${((currentIndex + 1) / totalExercises) * 100}%"></div>
        </div>
      </div>
      
      <div class="exercise-main">
        <h2>${exercise.name}</h2>
        <p class="exercise-description">${exercise.description}</p>
        
        <div class="timer-container">
          <div class="timer" id="exercise-timer">
            <span class="timer-number" id="timer-number">${exercise.duration}</span>
            <span class="timer-label">segundos</span>
          </div>
        </div>
        
        <div class="exercise-info">
          <div class="info-box">
            <span class="info-label">Ejercicio:</span>
            <span class="info-value">${exercise.duration}s</span>
          </div>
          <div class="info-box">
            <span class="info-label">Descanso:</span>
            <span class="info-value">${exercise.rest}s</span>
          </div>
        </div>
      </div>
    `;
    }

    // Renderizar estadísticas
    renderStats() {
        const statsContainer = document.getElementById('stats-display');
        if (!statsContainer || !authManager.currentUser) return;

        const user = authManager.currentUser;
        const stats = user.stats || { totalWorkouts: 0, totalMinutes: 0 };

        statsContainer.innerHTML = `
      <div class="stats-header">
        <h2>Mi Perfil</h2>
        <p class="user-name">${user.name}</p>
        ${!user.isGuest ? `<p class="user-email">${user.email}</p>` : ''}
      </div>
      
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-value">${stats.totalWorkouts}</div>
          <div class="stat-label">Rutinas Completadas</div>
        </div>
        <div class="stat-card">
          <div class="stat-value">${stats.totalMinutes}</div>
          <div class="stat-label">Minutos de Ejercicio</div>
        </div>
      </div>
    `;
    }

    // Actualizar navegación
    updateNavigation() {
        const navbar = document.getElementById('navbar');
        const navUser = document.getElementById('nav-user');
        const navGuest = document.getElementById('nav-guest');

        if (authManager.currentUser) {
            // Mostrar navbar cuando está autenticado
            if (navbar) navbar.style.display = 'block';
            if (navUser) navUser.style.display = 'flex';
            if (navGuest) navGuest.style.display = 'none';

            const userNameEl = document.getElementById('user-name');
            if (userNameEl) {
                userNameEl.textContent = authManager.currentUser.name;
            }
        } else {
            // Ocultar navbar cuando NO está autenticado
            if (navbar) navbar.style.display = 'none';
            if (navUser) navUser.style.display = 'none';
            if (navGuest) navGuest.style.display = 'flex';
        }
    }
}

const uiManager = new UIManager();
