// Aplicación principal
class QuickFitnessApp {
    constructor() {
        this.currentWorkout = null;
        this.currentExerciseIndex = 0;
        this.isExercising = false;
        this.timerInterval = null;
        this.workoutStartTime = null;
    }

    // Inicializar aplicación
    init() {
        this.setupEventListeners();
        this.checkAuthStatus();
    }

    // Configurar event listeners
    setupEventListeners() {
        // Autenticación
        document.getElementById('login-form')?.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleLogin();
        });

        // Navegación
        document.getElementById('btn-logout')?.addEventListener('click', () => {
            this.logout();
        });

        document.getElementById('btn-back-to-menu')?.addEventListener('click', () => {
            this.backToMenu();
        });

        document.getElementById('btn-back-from-goals')?.addEventListener('click', () => {
            this.backToMenu();
        });

        document.getElementById('btn-back-from-workouts')?.addEventListener('click', () => {
            this.backToMenu();
        });

        document.getElementById('btn-back-from-exercise')?.addEventListener('click', () => {
            this.stopWorkout();
        });

        document.getElementById('btn-back-from-routines')?.addEventListener('click', () => {
            this.logout();
        });

        // Botones de autenticación rápida
        document.getElementById('btn-guest-login')?.addEventListener('click', () => {
            this.loginAsGuest();
        });
    }

    // Verificar estado de autenticación
    checkAuthStatus() {
        if (authManager.isAuthenticated()) {
            uiManager.updateNavigation();
            uiManager.showView('menu');
            uiManager.renderRoutinesMenu();
        } else {
            uiManager.showView('auth');
        }
    }

    // Manejar login
    handleLogin() {
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;

        if (!email || !password) {
            uiManager.showNotification('Por favor completa todos los campos', 'error');
            return;
        }

        try {
            authManager.login(email, password);
            uiManager.updateNavigation();
            this.clearAuthForms();
            uiManager.showView('menu');
            uiManager.renderRoutinesMenu();
            uiManager.showNotification(`¡Bienvenido ${authManager.currentUser.name}!`, 'success');
        } catch (error) {
            uiManager.showNotification(error.message, 'error');
        }
    }

    // Login como invitado
    loginAsGuest() {
        authManager.loginGuest();
        uiManager.updateNavigation();
        uiManager.showView('menu');
        uiManager.renderRoutinesMenu();
        uiManager.showNotification('¡Sesión iniciada como invitado!', 'success');
    }

    // Logout
    logout() {
        authManager.logout();
        uiManager.updateNavigation();
        this.clearAuthForms();
        uiManager.showView('auth');
        uiManager.showNotification('Sesión cerrada', 'info');
    }

    // Seleccionar objetivo
    selectGoal(goalId) {
        uiManager.showView('workouts');
        uiManager.renderWorkouts(goalId);
        this.currentGoalId = goalId;
    }

    // Comenzar rutina
    startWorkout(goalId, workoutId) {
        const workouts = workoutDatabase[goalId];
        this.currentWorkout = workouts.find(w => w.id === workoutId);

        if (!this.currentWorkout) {
            uiManager.showNotification('Rutina no encontrada', 'error');
            return;
        }

        this.currentExerciseIndex = 0;
        this.isExercising = false;
        this.workoutStartTime = Date.now();

        uiManager.showView('workout');
        this.showExercise();
    }

    // Mostrar ejercicio actual
    showExercise() {
        if (this.currentExerciseIndex >= this.currentWorkout.exercises.length) {
            this.completeWorkout();
            return;
        }

        const exercise = this.currentWorkout.exercises[this.currentExerciseIndex];
        uiManager.renderExercise(exercise, this.currentExerciseIndex, this.currentWorkout.exercises.length);

        this.startExerciseTimer(exercise);
    }

    // Temporizador de ejercicio
    startExerciseTimer(exercise) {
        clearInterval(this.timerInterval);
        let timeLeft = exercise.duration;
        const timerElement = document.getElementById('timer-number');

        const updateTimer = () => {
            timerElement.textContent = timeLeft;

            if (timeLeft <= 0) {
                clearInterval(this.timerInterval);
                this.playSound('success');

                if (exercise.rest > 0) {
                    this.showRestPeriod(exercise.rest);
                } else {
                    this.nextExercise();
                }
            }
            timeLeft--;
        };

        updateTimer();
        this.timerInterval = setInterval(updateTimer, 1000);
    }

    // Período de descanso
    showRestPeriod(restTime) {
        const display = document.getElementById('exercise-display');
        let timeLeft = restTime;
        const timerElement = document.getElementById('timer-number');

        display.innerHTML = `
      <div class="rest-period">
        <h2>¡Descansa!</h2>
        <div class="timer" id="exercise-timer">
          <span class="timer-number" id="timer-number">${restTime}</span>
          <span class="timer-label">segundos</span>
        </div>
        <p class="rest-message">Próximo ejercicio en breve...</p>
      </div>
    `;

        clearInterval(this.timerInterval);

        const updateTimer = () => {
            const timerNum = document.getElementById('timer-number');
            if (timerNum) {
                timerNum.textContent = timeLeft;
            }

            if (timeLeft <= 0) {
                clearInterval(this.timerInterval);
                this.nextExercise();
            }
            timeLeft--;
        };

        updateTimer();
        this.timerInterval = setInterval(updateTimer, 1000);
    }

    // Siguiente ejercicio
    nextExercise() {
        this.currentExerciseIndex++;
        this.showExercise();
    }

    // Completar rutina
    completeWorkout() {
        const totalDuration = this.currentWorkout.duration;
        authManager.updateStats(totalDuration);

        uiManager.showView('completion');
        document.getElementById('completion-display').innerHTML = `
      <div class="completion-screen">
        <div class="completion-icon">🎉</div>
        <h2>¡Rutina Completada!</h2>
        <p class="completion-message">${this.currentWorkout.name}</p>
        
        <div class="completion-stats">
          <div class="stat">
            <span class="stat-label">Tiempo:</span>
            <span class="stat-value">${totalDuration} min</span>
          </div>
          <div class="stat">
            <span class="stat-label">Ejercicios:</span>
            <span class="stat-value">${this.currentWorkout.exercises.length}</span>
          </div>
        </div>
        
        <p class="completion-text">¡Excelente trabajo! Sigue así para alcanzar tus objetivos.</p>
        
        <button class="btn btn-primary btn-large" onclick="app.backToMenu()">
          Volver al Menú
        </button>
      </div>
    `;

        clearInterval(this.timerInterval);
        uiManager.showNotification('¡Rutina completada exitosamente!', 'success');
    }

    // Ir a estadísticas
    goToStats() {
        uiManager.showView('stats');
        uiManager.renderStats();
    }

    // Volver al menú
    backToMenu() {
        clearInterval(this.timerInterval);
        uiManager.showView('menu');
        uiManager.renderRoutinesMenu();
    }

    // Detener rutina
    stopWorkout() {
        clearInterval(this.timerInterval);
        const confirmed = confirm('¿Estás seguro de que deseas abandonar la rutina?');
        if (confirmed) {
            this.backToMenu();
            uiManager.showNotification('Rutina cancelada', 'info');
        }
    }

    // Limpiar formularios
    clearAuthForms() {
        document.getElementById('login-email').value = '';
        document.getElementById('login-password').value = '';
        document.getElementById('register-name').value = '';
        document.getElementById('register-email').value = '';
        document.getElementById('register-password').value = '';
        document.getElementById('register-confirm-password').value = '';
    }

    // Reproducir sonido
    playSound(type) {
        // Crear un sonido simple con Web Audio API
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();

        oscillator.connect(gain);
        gain.connect(audioContext.destination);

        if (type === 'success') {
            oscillator.frequency.value = 800;
            oscillator.type = 'sine';
            gain.gain.setValueAtTime(0.3, audioContext.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.2);
        }
    }
}

// Instancia global
const app = new QuickFitnessApp();

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});
