/**
 * MOPH Queue System - Contact Page JavaScript
 * Handles contact form validation, character count, and submission
 */

document.addEventListener('DOMContentLoaded', () => {
    initContactPage();
});

function initContactPage() {
    const form = document.getElementById('contact-form');
    const successDiv = document.getElementById('contact-success');
    const messageTextarea = document.getElementById('contact-message');
    const charCount = document.getElementById('contact-char-count');
    const phoneInput = document.getElementById('contact-phone');

    if (!form) return;

    // Format phone input
    phoneInput.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 10) value = value.slice(0, 10);
        e.target.value = value;
    });

    // Character counter
    messageTextarea.addEventListener('input', () => {
        const length = messageTextarea.value.length;
        charCount.textContent = length;

        charCount.classList.remove('warning', 'danger');
        if (length > 1800) {
            charCount.classList.add('warning');
        } else if (length >= 2000) {
            charCount.classList.add('danger');
        }
    });

    // Form submission
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Validate
        const name = form.name.value.trim();
        const email = form.email.value.trim();
        const phone = form.phone.value.trim();
        const subject = form.subject.value;
        const message = form.message.value.trim();
        const privacy = form.privacy.checked;

        if (!name || !email || !phone || !subject || !message || !privacy) {
            Toast.error(i18n.t('error'), i18n.t('required'));
            return;
        }

        if (!Utils.validateEmail(email)) {
            Toast.error(i18n.t('error'), 'อีเมลไม่ถูกต้อง');
            form.email.focus();
            return;
        }

        if (!Utils.validateThaiPhone(phone)) {
            Toast.error(i18n.t('error'), 'เบอร์โทรศัพท์ไม่ถูกต้อง (ต้องเป็น 10 หลัก เริ่มต้นด้วย 0)');
            form.phone.focus();
            return;
        }

        // Show loading
        const submitBtn = form.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span class="spinner" style="width: 20px; height: 20px; border-width: 2px;"></span> ${i18n.t('loading')}`;

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1200));

        // Save to localStorage (for demo)
        const contacts = Utils.storage.get('moph_contacts') || [];
        contacts.push({
            name,
            email,
            phone,
            subject,
            message,
            submittedAt: new Date().toISOString()
        });
        Utils.storage.set('moph_contacts', contacts);

        // Show success
        form.hidden = true;
        successDiv.hidden = false;
        successDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });

        Toast.success(i18n.t('contact_success'));
    });
}