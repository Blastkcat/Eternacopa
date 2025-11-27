
// Initialize theme
const initTheme = () => {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
};
function setupPasswordToggles() {
    const toggleButtons = document.querySelectorAll('.password-toggle-btn');
    
    toggleButtons.forEach(button => {
        button.addEventListener('click', () => {
            const inputWrapper = button.parentElement;
            const input = inputWrapper.querySelector('input[type="password"], input[type="text"]');
            
            if (input.type === 'password') {
                input.type = 'text';
                button.classList.add('toggled');
                button.setAttribute('aria-label', 'Ocultar contraseña');
            } else {
                input.type = 'password';
                button.classList.remove('toggled');
                button.setAttribute('aria-label', 'Mostrar contraseña');
            }
        });
    });
}
// thmeme
const themeToggle = document.getElementById('theme-toggle');
if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        
        announceToScreenReader(`Tema cambiado a modo ${newTheme === 'light' ? 'claro' : 'oscuro'}`);
    });
}

// login
const loginForm = document.getElementById('login-form');
if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;
        clearErrors();
        let hasErrors = false;
        
        if (!email) {
            showError('email', 'El email es requerido');
            hasErrors = true;
        } else if (!isValidEmail(email)) {
            showError('email', 'Ingrese un email válido');
            hasErrors = true;
        }
        
        if (!password) {
            showError('password', 'La contraseña es requerida');
            hasErrors = true;
        }
        
        if (hasErrors) {
            announceToScreenReader('Por favor corrija los errores en el formulario');
            return;
        }
        
        const validUsers = [
            { email: 'admin@mundiales.com', password: 'admin123', name: 'Administrador' },
            { email: 'usuario@test.com', password: 'user123', name: 'Usuario Demo' }
        ];
        
        const user = validUsers.find(u => u.email === email && u.password === password);
        
        if (user) {
            //localStorage
            localStorage.setItem('isLoggedIn', 'true');
            localStorage.setItem('userEmail', user.email);
            localStorage.setItem('userName', user.name);
            
            announceToScreenReader('Inicio de sesión exitoso, redirigiendo...');
            showSuccessMessage('¡Inicio de sesión exitoso! Redirigiendo...');
        
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 1000);
        } else {
            showError('password', 'Email o contraseña incorrectos');
            announceToScreenReader('Error: Credenciales incorrectas');
        }
    });
}

// register
const registerForm = document.getElementById('register-form');
if (registerForm) {
    registerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;
        clearErrors();
        
        let hasErrors = false;
        
        if (!name) {
            showError('name', 'El nombre es requerido');
            hasErrors = true;
        } else if (name.length < 3) {
            showError('name', 'El nombre debe tener al menos 3 caracteres');
            hasErrors = true;
        }
        
        if (!email) {
            showError('email', 'El email es requerido');
            hasErrors = true;
        } else if (!isValidEmail(email)) {
            showError('email', 'Ingrese un email válido');
            hasErrors = true;
        }
        
        if (!password) {
            showError('password', 'La contraseña es requerida');
            hasErrors = true;
        } else if (password.length < 6) {
            showError('password', 'La contraseña debe tener al menos 6 caracteres');
            hasErrors = true;
        }
        
        if (hasErrors) {
            announceToScreenReader('Por favor corrija los errores en el formulario');
            return;
        }
        
        // localStorage
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userEmail', email);
        localStorage.setItem('userName', name);
        
        announceToScreenReader('Registro exitoso, redirigiendo...');
        showSuccessMessage('¡Cuenta creada exitosamente! Redirigiendo...');
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    });
}

// validaciones
function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function showError(fieldId, message) {
    const errorElement = document.getElementById(`${fieldId}-error`);
    const inputElement = document.getElementById(fieldId);
    
    if (errorElement) {
        errorElement.textContent = message;
        errorElement.style.display = 'block';
    }
    
    if (inputElement) {
        inputElement.setAttribute('aria-invalid', 'true');
        inputElement.classList.add('input-error');
        inputElement.focus();
    }
}

function clearErrors() {
    const errorMessages = document.querySelectorAll('.error-message');
    const inputs = document.querySelectorAll('.form-input');
    
    errorMessages.forEach(msg => {
        msg.textContent = '';
        msg.style.display = 'none';
    });
    
    inputs.forEach(input => {
        input.removeAttribute('aria-invalid');
        input.classList.remove('input-error');
    });
}

function showSuccessMessage(message) {
    const successDiv = document.createElement('div');
    successDiv.className = 'success-message';
    successDiv.setAttribute('role', 'alert');
    successDiv.textContent = message;
    
    const container = document.querySelector('.login-card');
    if (container) {
        container.insertBefore(successDiv, container.firstChild);
        
        setTimeout(() => {
            successDiv.remove();
        }, 3000);
    }
}

function announceToScreenReader(message) {
    const announcement = document.createElement('div');
    announcement.setAttribute('role', 'status');
    announcement.setAttribute('aria-live', 'polite');
    announcement.className = 'sr-only';
    announcement.textContent = message;
    document.body.appendChild(announcement);
    setTimeout(() => announcement.remove(), 1000);
}

const inputs = document.querySelectorAll('.form-input');
inputs.forEach(input => {
    input.addEventListener('blur', () => {
        const fieldId = input.id;
        const value = input.value.trim();
        const errorElement = document.getElementById(`${fieldId}-error`);
        if (errorElement) {
            errorElement.textContent = '';
            errorElement.style.display = 'none';
        }
        input.removeAttribute('aria-invalid');
        input.classList.remove('input-error');
        
        if (!value && input.hasAttribute('required')) {
            const fieldName = input.previousElementSibling?.textContent || 'Este campo';
            showError(fieldId, `${fieldName} es requerido`);
        } else if (fieldId === 'email' && value && !isValidEmail(value)) {
            showError(fieldId, 'Ingrese un email válido');
        } else if (fieldId === 'password' && value && value.length < 6) {
            showError(fieldId, 'La contraseña debe tener al menos 6 caracteres');
        } else if (fieldId === 'name' && value && value.length < 3) {
            showError(fieldId, 'El nombre debe tener al menos 3 caracteres');
        }
    });

    input.addEventListener('input', () => {
        const errorElement = document.getElementById(`${input.id}-error`);
        if (errorElement && errorElement.textContent) {
            errorElement.textContent = '';
            errorElement.style.display = 'none';
            input.removeAttribute('aria-invalid');
            input.classList.remove('input-error');
        }
    });
});

initTheme();
setupPasswordToggles();

const style = document.createElement('style');
style.textContent = `
    .sr-only {
        position: absolute;
        width: 1px;
        height: 1px;
        padding: 0;
        margin: -1px;
        overflow: hidden;
        clip: rect(0, 0, 0, 0);
        white-space: nowrap;
        border-width: 0;
    }
`;
document.head.appendChild(style);
