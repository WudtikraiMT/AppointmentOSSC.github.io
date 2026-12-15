/**
 * MOPH Queue System - Login Page JavaScript
 * Handles login form, password toggle, and demo authentication
 */

document.addEventListener('DOMContentLoaded', () => {
    initLoginPage();
});

function initLoginPage() {
    const form = document.getElementById('login-form');
    const passwordInput = document.getElementById('password');
    const toggleBtn = document.querySelector('.btn-toggle-password');
    const errorAlert = document.getElementById('login-error');

    if (!form) return;

    // Password toggle
    if (toggleBtn && passwordInput) {
        toggleBtn.addEventListener('click', () => {
            const isPassword = passwordInput.type === 'password';
            passwordInput.type = isPassword ? 'text' : 'password';
            toggleBtn.setAttribute('aria-pressed', isPassword);
            toggleBtn.setAttribute('aria-label', isPassword ? 'ซ่อนรหัสผ่าน' : 'แสดงรหัสผ่าน');
        });
    }

    // Form submission
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const username = form.username.value.trim();
        const password = form.password.value;
        const rememberMe = form.rememberMe.checked;

        // Hide previous error
        errorAlert.hidden = true;

        // Basic validation
        if (!username || !password) {
            showError(i18n.t('required'));
            return;
        }

        // Show loading
        const submitBtn = form.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span class="spinner" style="width: 20px; height: 20px; border-width: 2px;"></span> ${i18n.t('loading')}`;

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Demo authentication
        const validCredentials = {
            'admin': 'admin123',
            'staff': 'staff123',
            'manager': 'manager123'
        };

        if (validCredentials[username] && validCredentials[username] === password) {
            // Success
            const userData = {
                username,
                name: getUserDisplayName(username),
                role: getUserRole(username),
                loggedInAt: new Date().toISOString()
            };

            if (rememberMe) {
                Utils.storage.set('moph_user', userData);
            } else {
                Utils.session.set('moph_user', userData);
            }

            Toast.success(i18n.t('success'), 'เข้าสู่ระบบสำเร็จ');

            // Redirect to admin dashboard (or back to home for demo)
            setTimeout(() => {
                window.location.href = '../index.html';
            }, 1000);
        } else {
            // Failed
            submitBtn.disabled = false;
            submitBtn.textContent = i18n.t('login_btn');
            showError(i18n.t('login_error'));
            form.password.focus();
            form.password.select();
        }
    });

    function showError(message) {
        const errorMessage = errorAlert.querySelector('.alert-message');
        if (errorMessage) errorMessage.textContent = message;
        errorAlert.hidden = false;
        errorAlert.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    function getUserDisplayName(username) {
        const names = {
            'admin': 'ผู้ดูแลระบบ',
            'staff': 'เจ้าหน้าที่บริการ',
            'manager': 'ผู้จัดการ'
        };
        return names[username] || username;
    }

    function getUserRole(username) {
        const roles = {
            'admin': 'administrator',
            'staff': 'staff',
            'manager': 'manager'
        };
        return roles[username] || 'user';
    }

    // Check for existing session
    const existingUser = Utils.session.get('moph_user') || Utils.storage.get('moph_user');
    if (existingUser) {
        // Optionally show logged in state
        console.log('Existing session found:', existingUser.username);
    }
}