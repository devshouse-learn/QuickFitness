// Sistema de autenticación
class AuthManager {
    constructor() {
        this.currentUser = this.loadUser();
    }

    loadUser() {
        const user = localStorage.getItem('currentUser');
        return user ? JSON.parse(user) : null;
    }

    saveUser(user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        this.currentUser = user;
    }

    loginGuest() {
        const guestUser = {
            id: 'guest-' + Date.now(),
            name: 'Invitado',
            email: null,
            isGuest: true,
            createdAt: new Date().toISOString()
        };
        this.saveUser(guestUser);
        return guestUser;
    }

    register(name, email, password) {
        // Validar que el email no esté registrado
        const allUsers = this.getAllUsers();
        if (allUsers.some(u => u.email === email)) {
            throw new Error('El email ya está registrado');
        }

        const newUser = {
            id: 'user-' + Date.now(),
            name,
            email,
            password: this.hashPassword(password),
            isGuest: false,
            createdAt: new Date().toISOString(),
            stats: {
                totalWorkouts: 0,
                totalMinutes: 0,
                streak: 0,
                lastWorkout: null
            }
        };

        allUsers.push(newUser);
        localStorage.setItem('allUsers', JSON.stringify(allUsers));
        this.saveUser(newUser);
        return newUser;
    }

    login(email, password) {
        const allUsers = this.getAllUsers();
        const user = allUsers.find(u => u.email === email);

        if (!user) {
            throw new Error('Usuario no encontrado');
        }

        if (this.hashPassword(password) !== user.password) {
            throw new Error('Contraseña incorrecta');
        }

        this.saveUser(user);
        return user;
    }

    logout() {
        localStorage.removeItem('currentUser');
        this.currentUser = null;
    }

    getAllUsers() {
        const users = localStorage.getItem('allUsers');
        return users ? JSON.parse(users) : [];
    }

    hashPassword(password) {
        // Simple hash para demo (en producción usar bcrypt)
        return btoa(password);
    }

    isAuthenticated() {
        return this.currentUser !== null;
    }

    updateStats(workoutDuration) {
        if (this.currentUser && !this.currentUser.isGuest) {
            const stats = this.currentUser.stats || {
                totalWorkouts: 0,
                totalMinutes: 0,
                streak: 0,
                lastWorkout: null
            };

            stats.totalWorkouts += 1;
            stats.totalMinutes += workoutDuration;
            stats.lastWorkout = new Date().toISOString();

            this.currentUser.stats = stats;
            this.saveUser(this.currentUser);

            // Actualizar en la lista general
            const allUsers = this.getAllUsers();
            const index = allUsers.findIndex(u => u.id === this.currentUser.id);
            if (index !== -1) {
                allUsers[index] = this.currentUser;
                localStorage.setItem('allUsers', JSON.stringify(allUsers));
            }
        }
    }
}

// Instancia global
const authManager = new AuthManager();
