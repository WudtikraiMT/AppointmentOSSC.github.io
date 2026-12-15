/**
 * MOPH Queue System - Main JavaScript
 * Core utilities, components, and shared functionality
 */

// ========================================
// Utility Functions
// ========================================

const Utils = {
    // Generate unique ID
    uid(prefix = '') {
        return prefix + Math.random().toString(36).substr(2, 9) + Date.now().toString(36);
    },

    // Debounce function
    debounce(fn, delay = 300) {
        let timeoutId;
        return (...args) => {
            clearTimeout(timeoutId);
            timeoutId = setTimeout(() => fn.apply(this, args), delay);
        };
    },

    // Throttle function
    throttle(fn, limit = 300) {
        let inThrottle;
        return (...args) => {
            if (!inThrottle) {
                fn.apply(this, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },

    // Format date to Thai format
    formatDateTH(date, options = {}) {
        const defaultOptions = {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            ...options
        };
        return new Date(date).toLocaleDateString('th-TH', defaultOptions);
    },

    // Format date to ISO string (YYYY-MM-DD)
    formatDateISO(date) {
        const d = new Date(date);
        return d.toISOString().split('T')[0];
    },

    // Parse Thai Buddhist year to Gregorian
    parseThaiYear(thaiYear) {
        return parseInt(thaiYear) - 543;
    },

    // Format Gregorian to Thai Buddhist year
    formatThaiYear(gregorianYear) {
        return parseInt(gregorianYear) + 543;
    },

    // Validate Thai ID card (13 digits with checksum)
    validateThaiID(id) {
        if (!/^\d{13}$/.test(id)) return false;
        let sum = 0;
        for (let i = 0; i < 12; i++) {
            sum += parseInt(id[i]) * (13 - i);
        }
        const checkDigit = (10 - (sum % 10)) % 10;
        return checkDigit === parseInt(id[12]);
    },

    // Validate email
    validateEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    },

    // Validate Thai phone
    validateThaiPhone(phone) {
        return /^0[0-9]{9}$/.test(phone.replace(/[-\s]/g, ''));
    },

    // Format phone for display
    formatPhone(phone) {
        const cleaned = phone.replace(/\D/g, '');
        if (cleaned.length === 10) {
            return cleaned.replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2-$3');
        }
        return phone;
    },

    // Sanitize HTML
    sanitizeHTML(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    },

    // Get URL params
    getURLParams() {
        return new URLSearchParams(window.location.search);
    },

    // Set URL param without reload
    setURLParam(key, value) {
        const url = new URL(window.location);
        if (value) {
            url.searchParams.set(key, value);
        } else {
            url.searchParams.delete(key);
        }
        window.history.replaceState({}, '', url);
    },

    // Local storage helpers
    storage: {
        get(key, defaultValue = null) {
            try {
                const item = localStorage.getItem(key);
                return item ? JSON.parse(item) : defaultValue;
            } catch {
                return defaultValue;
            }
        },
        set(key, value) {
            try {
                localStorage.setItem(key, JSON.stringify(value));
                return true;
            } catch {
                return false;
            }
        },
        remove(key) {
            localStorage.removeItem(key);
        },
        clear() {
            localStorage.clear();
        }
    },

    // Session storage helpers
    session: {
        get(key, defaultValue = null) {
            try {
                const item = sessionStorage.getItem(key);
                return item ? JSON.parse(item) : defaultValue;
            } catch {
                return defaultValue;
            }
        },
        set(key, value) {
            try {
                sessionStorage.setItem(key, JSON.stringify(value));
                return true;
            } catch {
                return false;
            }
        },
        remove(key) {
            sessionStorage.removeItem(key);
        }
    }
};

// ========================================
// Toast Notification System
// ========================================

const Toast = {
    container: null,

    init() {
        this.container = document.getElementById('toast-container');
        if (!this.container) {
            this.container = document.createElement('div');
            this.container.id = 'toast-container';
            this.container.className = 'toast-container';
            document.body.appendChild(this.container);
        }
    },

    show(message, type = 'info', title = '', duration = 5000) {
        if (!this.container) this.init();

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.setAttribute('role', 'alert');
        toast.setAttribute('aria-live', 'polite');

        const icons = {
            info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/></svg>',
            success: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
            warning: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
            danger: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>'
        };

        toast.innerHTML = `
            <div class="toast-icon">${icons[type] || icons.info}</div>
            <div class="toast-content">
                ${title ? `<div class="toast-title">${Utils.sanitizeHTML(title)}</div>` : ''}
                <div class="toast-message">${Utils.sanitizeHTML(message)}</div>
            </div>
            <button class="toast-close" aria-label="${i18n.t('close')}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
        `;

        toast.querySelector('.toast-close').addEventListener('click', () => this.remove(toast));
        this.container.appendChild(toast);

        if (duration > 0) {
            setTimeout(() => this.remove(toast), duration);
        }

        return toast;
    },

    remove(toast) {
        if (!toast || !toast.parentNode) return;
        toast.style.animation = 'toast-in 0.3s reverse';
        setTimeout(() => toast.remove(), 300);
    },

    success(message, title = '') { return this.show(message, 'success', title); },
    error(message, title = '') { return this.show(message, 'danger', title); },
    warning(message, title = '') { return this.show(message, 'warning', title); },
    info(message, title = '') { return this.show(message, 'info', title); }
};

// ========================================
// Loading Overlay
// ========================================

const Loading = {
    overlay: null,

    init() {
        this.overlay = document.getElementById('loading-overlay');
    },

    show(message = '') {
        if (!this.overlay) this.init();
        if (this.overlay) {
            const msgEl = this.overlay.querySelector('p');
            if (msgEl && message) msgEl.textContent = message;
            this.overlay.hidden = false;
            document.body.style.overflow = 'hidden';
        }
    },

    hide() {
        if (this.overlay) {
            this.overlay.hidden = true;
            document.body.style.overflow = '';
        }
    }
};

// ========================================
// Modal System
// ========================================

const Modal = {
    openModals: [],

    show(content, options = {}) {
        const {
            title = '',
            size = 'md', // sm, md, lg, xl
            closable = true,
            onClose = null
        } = options;

        const overlay = document.createElement('div');
        overlay.className = 'modal-overlay';
        overlay.setAttribute('role', 'dialog');
        overlay.setAttribute('aria-modal', 'true');
        overlay.setAttribute('aria-labelledby', 'modal-title');

        const sizes = {
            sm: 'max-w-sm',
            md: 'max-w-md',
            lg: 'max-w-lg',
            xl: 'max-w-xl'
        };

        overlay.innerHTML = `
            <div class="modal ${sizes[size]}" role="document">
                <div class="modal-header">
                    <h2 id="modal-title" class="modal-title">${Utils.sanitizeHTML(title)}</h2>
                    ${closable ? `
                        <button class="modal-close" aria-label="${i18n.t('close')}">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="24" height="24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
                        </button>
                    ` : ''}
                </div>
                <div class="modal-body">${content}</div>
            </div>
        `;

        const modalEl = overlay.querySelector('.modal');
        const closeBtn = overlay.querySelector('.modal-close');

        const close = () => {
            overlay.classList.remove('show');
            setTimeout(() => {
                overlay.remove();
                const idx = this.openModals.indexOf(overlay);
                if (idx > -1) this.openModals.splice(idx, 1);
                if (onClose) onClose();
            }, 250);
        };

        if (closeBtn) closeBtn.addEventListener('click', close);
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) close();
        });

        document.addEventListener('keydown', function escHandler(e) {
            if (e.key === 'Escape' && overlay.classList.contains('show')) {
                close();
                document.removeEventListener('keydown', escHandler);
            }
        });

        document.body.appendChild(overlay);
        this.openModals.push(overlay);

        // Trigger animation
        requestAnimationFrame(() => overlay.classList.add('show'));

        return { close, overlay, modalEl };
    },

    confirm(message, title = '', options = {}) {
        return new Promise((resolve) => {
            const {
                confirmText = i18n.t('confirm'),
                cancelText = i18n.t('cancel'),
                type = 'warning'
            } = options;

            const content = `
                <div class="text-center">
                    <p style="margin-bottom: var(--space-6);">${Utils.sanitizeHTML(message)}</p>
                    <div class="btn-group justify-center">
                        <button class="btn btn-secondary modal-cancel">${Utils.sanitizeHTML(cancelText)}</button>
                        <button class="btn btn-${type === 'danger' ? 'danger' : 'primary'} modal-confirm">${Utils.sanitizeHTML(confirmText)}</button>
                    </div>
                </div>
            `;

            const modal = this.show(content, { title, size: 'sm' });
            modal.overlay.querySelector('.modal-confirm').addEventListener('click', () => {
                modal.close();
                resolve(true);
            });
            modal.overlay.querySelector('.modal-cancel').addEventListener('click', () => {
                modal.close();
                resolve(false);
            });
        });
    },

    alert(message, title = '', type = 'info') {
        return new Promise((resolve) => {
            const content = `
                <div class="text-center">
                    <p style="margin-bottom: var(--space-6);">${Utils.sanitizeHTML(message)}</p>
                    <button class="btn btn-primary modal-ok" style="min-width: 100px;">${i18n.t('ok')}</button>
                </div>
            `;
            const modal = this.show(content, { title, size: 'sm' });
            modal.overlay.querySelector('.modal-ok').addEventListener('click', () => {
                modal.close();
                resolve(true);
            });
        });
    },

    closeAll() {
        [...this.openModals].forEach(modal => {
            modal.classList.remove('show');
            setTimeout(() => modal.remove(), 250);
        });
        this.openModals = [];
    }
};

// ========================================
// Form Validation
// ========================================

const Validator = {
    rules: {
        required: (value) => value !== undefined && value !== null && value !== '',
        thaiID: (value) => !value || Utils.validateThaiID(value),
        email: (value) => !value || Utils.validateEmail(value),
        phone: (value) => !value || Utils.validateThaiPhone(value),
        minLength: (min) => (value) => !value || value.length >= min,
        maxLength: (max) => (value) => !value || value.length <= max,
        pattern: (regex) => (value) => !value || regex.test(value),
        custom: (fn) => fn
    },

    validateField(field, rules) {
        const value = field.value.trim();
        const errors = [];

        for (const rule of rules) {
            let validator;
            let message;

            if (typeof rule === 'string') {
                validator = this.rules[rule];
                message = field.dataset[`error${rule.charAt(0).toUpperCase() + rule.slice(1)}`] || i18n.t('error');
            } else if (typeof rule === 'object') {
                validator = rule.validator;
                message = rule.message || i18n.t('error');
            } else if (typeof rule === 'function') {
                validator = rule;
                message = field.dataset.errorCustom || i18n.t('error');
            }

            if (validator && !validator(value)) {
                errors.push(message);
            }
        }

        this.setFieldError(field, errors[0] || null);
        return errors.length === 0;
    },

    validateForm(form, rulesMap) {
        let isValid = true;
        const firstInvalid = null;

        for (const [fieldName, rules] of Object.entries(rulesMap)) {
            const field = form.querySelector(`[name="${fieldName}"]`);
            if (field) {
                const fieldValid = this.validateField(field, rules);
                if (!fieldValid && !firstInvalid) {
                    isValid = false;
                    field.focus();
                }
            }
        }

        return isValid;
    },

    setFieldError(field, error) {
        const formGroup = field.closest('.form-group');
        if (!formGroup) return;

        let errorEl = formGroup.querySelector('.form-error');
        if (error) {
            field.classList.add('error');
            if (!errorEl) {
                errorEl = document.createElement('div');
                errorEl.className = 'form-error';
                formGroup.appendChild(errorEl);
            }
            errorEl.textContent = error;
        } else {
            field.classList.remove('error');
            if (errorEl) errorEl.remove();
        }
    },

    clearErrors(form) {
        form.querySelectorAll('.error').forEach(el => el.classList.remove('error'));
        form.querySelectorAll('.form-error').forEach(el => el.remove());
    }
};

// ========================================
// Skeleton Loading
// ========================================

const Skeleton = {
    card() {
        return `
            <div class="card">
                <div class="skeleton" style="height: 160px; border-radius: var(--radius-lg) var(--radius-lg) 0 0;"></div>
                <div class="card-body">
                    <div class="skeleton" style="height: 24px; width: 60%; margin-bottom: var(--space-3);"></div>
                    <div class="skeleton" style="height: 16px; width: 80%; margin-bottom: var(--space-2);"></div>
                    <div class="skeleton" style="height: 16px; width: 50%;"></div>
                </div>
            </div>
        `;
    },

    tableRow(cols = 5) {
        return `
            <tr>
                ${Array(cols).fill('<td><div class="skeleton" style="height: 16px; width: 80%;"></div></td>').join('')}
            </tr>
        `;
    },

    listItem() {
        return `
            <div class="d-flex gap-3 align-center p-3">
                <div class="skeleton" style="width: 48px; height: 48px; border-radius: var(--radius-full);"></div>
                <div class="flex-1">
                    <div class="skeleton" style="height: 18px; width: 40%; margin-bottom: var(--space-2);"></div>
                    <div class="skeleton" style="height: 14px; width: 60%;"></div>
                </div>
            </div>
        `;
    }
};

// ========================================
// Data Management (Mock Data for Demo)
// ========================================

const MockData = {
    // Service categories matching MOPH
    categories: [
        { id: 'hospital', name: { th: 'โรงพยาบาล', en: 'Hospitals' }, icon: 'hospital', desc: { th: 'จองคิวบริการสาธารณสุข โรงพยาบาลทั่วประเทศ', en: 'Book public health services at hospitals nationwide' } },
        { id: 'medical8', name: { th: 'งานประกอบโรคศิลปะ 8 สาขา', en: 'Medical Practice (8 Fields)' }, icon: 'medical', desc: { th: 'จองคิวขอรับบริการใบอนุญาตประกอบโรคศิลปะ', en: 'Book medical practice license services' } },
        { id: 'medical3', name: { th: 'งานประกอบโรคศิลปะ 3 ศาสตร์', en: 'Medical Practice (3 Fields)' }, icon: 'medical', desc: { th: 'จองคิวขอรับบริการใบอนุญาต 3 ศาสตร์', en: 'Book 3-field medical practice license services' } },
        { id: 'advertising', name: { th: 'งานโฆษณาสถานพยาบาล', en: 'Hospital Advertising' }, icon: 'megaphone', desc: { th: 'จองคิวขอรับบริการอนุญาตโฆษณาสถานพยาบาล', en: 'Book hospital advertising permit services' } },
        { id: 'ivf', name: { th: 'งานเทคโนโลยีเจริญพันธุ์ (IVF)', en: 'IVF Technology' }, icon: 'baby', desc: { th: 'จองคิวขอรับบริการเทคโนโลยีช่วยการเจริญพันธุ์', en: 'Book assisted reproductive technology services' } },
        { id: 'healthbiz', name: { th: 'สถานประกอบการเพื่อสุขภาพ', en: 'Health Business' }, icon: 'building', desc: { th: 'สปา พนักงานนวด ผู้ดำเนินการสปา', en: 'Spa, massage therapists, spa operators' } }
    ],

    // Mock organizations per category
    organizations: {
        hospital: [
            { id: 'h1', name: { th: 'โรงพยาบาลศิริราช พิยะมหาราชการุณย์', en: 'Siriraj Hospital' }, province: 'Bangkok', type: 'public' },
            { id: 'h2', name: { th: 'โรงพยาบาลจุฬาลงกรณ์', en: 'Chulalongkorn Hospital' }, province: 'Bangkok', type: 'public' },
            { id: 'h3', name: { th: 'โรงพยาบาลรามาธิบดี', en: 'Ramathibodi Hospital' }, province: 'Bangkok', type: 'public' },
            { id: 'h4', name: { th: 'โรงพยาบาลพระมงกุฎเกล้า', en: 'Phramongkutklao Hospital' }, province: 'Bangkok', type: 'public' },
            { id: 'h5', name: { th: 'โรงพยาบาลศรีสะเกษ', en: 'Srisaket Hospital' }, province: 'Sisaket', type: 'public' },
            { id: 'h6', name: { th: 'โรงพยาบาลเชียงใหม่', en: 'Chiang Mai Hospital' }, province: 'Chiang Mai', type: 'public' },
            { id: 'h7', name: { th: 'โรงพยาบาลหาดใหญ่', en: 'Hat Yai Hospital' }, province: 'Songkhla', type: 'public' },
            { id: 'h8', name: { th: 'โรงพยาบาลขอนแก่น', en: 'Khon Kaen Hospital' }, province: 'Khon Kaen', type: 'public' }
        ],
        medical8: [
            { id: 'm8-1', name: { th: 'สำนักงานคณะกรรมการการแพทย์', en: 'Medical Council' }, province: 'Bangkok', type: 'gov' },
            { id: 'm8-2', name: { th: 'สำนักงานคณะกรรมการทันตแพทย์', en: 'Dental Council' }, province: 'Bangkok', type: 'gov' },
            { id: 'm8-3', name: { th: 'สำนักงานคณะกรรมการเภสัชกรรม', en: 'Pharmacy Council' }, province: 'Bangkok', type: 'gov' }
        ],
        medical3: [
            { id: 'm3-1', name: { th: 'สำนักงานคณะกรรมการพยาบาล', en: 'Nursing Council' }, province: 'Bangkok', type: 'gov' },
            { id: 'm3-2', name: { th: 'สำนักงานคณะกรรมการกายภาพบำบัด', en: 'Physical Therapy Council' }, province: 'Bangkok', type: 'gov' }
        ],
        advertising: [
            { id: 'adv-1', name: { th: 'สำนักงานปลัดกระทรวงสาธารณสุข', en: 'MOPH Permanent Secretary Office' }, province: 'Bangkok', type: 'gov' }
        ],
        ivf: [
            { id: 'ivf-1', name: { th: 'สถาบันวิจัยและพัฒนาการเจริญพันธุ์', en: 'Institute of Reproductive Research' }, province: 'Bangkok', type: 'gov' }
        ],
        healthbiz: [
            { id: 'hb-1', name: { th: 'กรมสนับสนุนบริการสุขภาพ', en: 'Dept. of Health Service Support' }, province: 'Bangkok', type: 'gov' }
        ]
    },

    // Service types per category
    serviceTypes: {
        hospital: [
            { id: 'opd', name: { th: 'ผู้ป่วยนอก (OPD)', en: 'Outpatient (OPD)' } },
            { id: 'dental', name: { th: 'ทันตกรรม', en: 'Dental' } },
            { id: 'health_check', name: { th: 'ตรวจสุขภาพ', en: 'Health Check-up' } },
            { id: 'vaccine', name: { th: 'วัคซีน/ฉีดวัคซีน', en: 'Vaccination' } },
            { id: 'physical_therapy', name: { th: 'กายภาพบำบัด', en: 'Physical Therapy' } }
        ],
        medical8: [
            { id: 'new_license', name: { th: 'ขอใบอนุญาตใหม่', en: 'New License' } },
            { id: 'renew_license', name: { th: 'ต่ออายุใบอนุญาต', en: 'Renew License' } },
            { id: 'change_info', name: { th: 'เปลี่ยนแปลงข้อมูล', en: 'Change Information' } }
        ],
        medical3: [
            { id: 'new_license', name: { th: 'ขอใบอนุญาตใหม่', en: 'New License' } },
            { id: 'renew_license', name: { th: 'ต่ออายุใบอนุญาต', en: 'Renew License' } }
        ],
        advertising: [
            { id: 'new_permit', name: { th: 'ขออนุญาตโฆษณาใหม่', en: 'New Advertising Permit' } },
            { id: 'renew_permit', name: { th: 'ต่ออายุอนุญาตโฆษณา', en: 'Renew Advertising Permit' } }
        ],
        ivf: [
            { id: 'consultation', name: { th: 'ปรึกษาการมีบุตรยาก', en: 'Infertility Consultation' } },
            { id: 'ivf_treatment', name: { th: 'รักษาด้วย IVF', en: 'IVF Treatment' } }
        ],
        healthbiz: [
            { id: 'spa_license', name: { th: 'ใบอนุญาตสปา', en: 'Spa License' } },
            { id: 'therapist_license', name: { th: 'ใบอนุญาตนักนวด', en: 'Therapist License' } },
            { id: 'operator_license', name: { th: 'ใบอนุญาตผู้ดำเนินการ', en: 'Operator License' } }
        ]
    },

    // Generate time slots for a date
    generateTimeSlots(date, serviceType) {
        const slots = [];
        const startHour = 8;
        const endHour = 16;
        const slotDuration = 20; // minutes

        for (let hour = startHour; hour < endHour; hour++) {
            for (let min = 0; min < 60; min += slotDuration) {
                const timeStr = `${hour.toString().padStart(2, '0')}:${min.toString().padStart(2, '0')}`;
                // Randomly mark some as booked
                const status = Math.random() > 0.7 ? 'booked' : 'available';
                slots.push({
                    time: timeStr,
                    status,
                    queueNumber: status === 'booked' ? Math.floor(Math.random() * 20) + 1 : null
                });
            }
        }
        return slots;
    },

    // Generate reference code
    generateRefCode() {
        return Math.random().toString(36).substr(2, 6).toUpperCase();
    },

    // Mock booking storage
    bookings: Utils.storage.get('moph_bookings') || [],

    saveBooking(booking) {
        this.bookings.push(booking);
        Utils.storage.set('moph_bookings', this.bookings);
    },

    findBooking(idCard, refCode) {
        return this.bookings.find(b => b.idCard === idCard && b.refCode === refCode);
    },

    updateBooking(idCard, refCode, updates) {
        const idx = this.bookings.findIndex(b => b.idCard === idCard && b.refCode === refCode);
        if (idx > -1) {
            this.bookings[idx] = { ...this.bookings[idx], ...updates };
            Utils.storage.set('moph_bookings', this.bookings);
            return this.bookings[idx];
        }
        return null;
    }
};

// ========================================
// Initialize on DOM Ready
// ========================================

document.addEventListener('DOMContentLoaded', () => {
    // Safety: ensure loading overlay is hidden
    const loadingOverlay = document.getElementById('loading-overlay');
    if (loadingOverlay) loadingOverlay.hidden = true;

    Toast.init();
    Loading.init();
    Modal.init();

    // Add smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // Auto-focus first input in forms
    document.querySelectorAll('form').forEach(form => {
        const firstInput = form.querySelector('input:not([type="hidden"]), select, textarea');
        if (firstInput && !form.hasAttribute('data-no-autofocus')) {
            // firstInput.focus();
        }
    });
});

// Export for global use
window.Utils = Utils;
window.Toast = Toast;
window.Loading = Loading;
window.Modal = Modal;
window.Validator = Validator;
window.Skeleton = Skeleton;
window.MockData = MockData;