/**
 * MOPH Queue System - Booking Page JavaScript
 * Handles multi-step booking form with validation
 */

document.addEventListener('DOMContentLoaded', () => {
    initBookingPage();
});

function initBookingPage() {
    const form = document.getElementById('booking-form');
    if (!form) return;

    // Initialize form state
    const state = {
        currentStep: 1,
        data: {},
        selectedTimeSlot: null
    };

    // DOM Elements
    const steps = form.querySelectorAll('.form-step');
    const progressSteps = document.querySelectorAll('.progress-step');
    const categorySelect = document.getElementById('category');
    const organizationSelect = document.getElementById('organization');
    const serviceTypeSelect = document.getElementById('serviceType');
    const bookingDateInput = document.getElementById('bookingDate');
    const timeSlotsContainer = document.getElementById('time-slots');
    const timeSlotsSection = document.getElementById('time-slots-section');
    const selectedTimeInput = document.getElementById('selectedTime');
    const timeHelp = document.getElementById('time-help');
    const idCardInput = document.getElementById('idCard');
    const submitBtn = form.querySelector('.btn-submit');
    const successModal = document.getElementById('success-modal');
    const refCodeDisplay = document.getElementById('ref-code-display');
    const printTicketBtn = document.getElementById('print-ticket-btn');
    const closeSuccessBtn = document.getElementById('close-success-btn');

    // Set date constraints
    setDateConstraints();

    // Populate categories
    populateCategories();

    // Event Listeners
    categorySelect.addEventListener('change', handleCategoryChange);
    organizationSelect.addEventListener('change', handleOrganizationChange);
    bookingDateInput.addEventListener('change', handleDateChange);
    idCardInput.addEventListener('input', formatIDCard);

    // Navigation buttons
    form.querySelectorAll('.btn-next').forEach(btn => {
        btn.addEventListener('click', () => goToStep(parseInt(btn.dataset.next)));
    });

    form.querySelectorAll('.btn-prev').forEach(btn => {
        btn.addEventListener('click', () => goToStep(parseInt(btn.dataset.prev)));
    });

    // Form submission
    form.addEventListener('submit', handleSubmit);

    // Success modal buttons
    printTicketBtn.addEventListener('click', handlePrintTicket);
    closeSuccessBtn.addEventListener('click', () => {
        successModal.hidden = true;
        window.location.href = '../index.html';
    });

    // Close modal on overlay click
    successModal.addEventListener('click', (e) => {
        if (e.target === successModal) {
            successModal.hidden = true;
            window.location.href = '../index.html';
        }
    });

    // ========================================
    // Functions
    // ========================================

    function setDateConstraints() {
        const today = new Date();
        const maxDate = new Date();
        maxDate.setDate(today.getDate() + 14); // Allow up to 14 days for demo (7 working days)

        bookingDateInput.min = formatDateISO(today);
        bookingDateInput.max = formatDateISO(maxDate);
    }

    function formatDateISO(date) {
        return date.toISOString().split('T')[0];
    }

    function populateCategories() {
        MockData.categories.forEach(cat => {
            const option = document.createElement('option');
            option.value = cat.id;
            option.textContent = i18n.t(`svc_${cat.id}`) || cat.name.th;
            categorySelect.appendChild(option);
        });
    }

    function handleCategoryChange() {
        const categoryId = categorySelect.value;

        // Reset downstream selects
        organizationSelect.innerHTML = '<option value="" data-i18n="org_placeholder">-- กรุณาเลือกหน่วยบริการ --</option>';
        organizationSelect.disabled = true;
        serviceTypeSelect.innerHTML = '<option value="" data-i18n="service_placeholder">-- กรุณาเลือกประเภทงาน --</option>';
        serviceTypeSelect.disabled = true;
        timeSlotsSection.hidden = true;
        timeSlotsContainer.innerHTML = '';
        selectedTimeInput.value = '';
        state.selectedTimeSlot = null;

        // Update next button
        updateNextButton(1);

        if (!categoryId) return;

        // Populate organizations
        const orgs = MockData.organizations[categoryId] || [];
        orgs.forEach(org => {
            const option = document.createElement('option');
            option.value = org.id;
            option.textContent = i18n.currentLang === 'th' ? org.name.th : org.name.en;
            option.dataset.category = categoryId;
            organizationSelect.appendChild(option);
        });

        organizationSelect.disabled = false;
        i18n.updatePageContent();
    }

    function handleOrganizationChange() {
        const categoryId = categorySelect.value;
        const orgId = organizationSelect.value;

        // Reset service type
        serviceTypeSelect.innerHTML = '<option value="" data-i18n="service_placeholder">-- กรุณาเลือกประเภทงาน --</option>';
        serviceTypeSelect.disabled = true;
        timeSlotsSection.hidden = true;
        timeSlotsContainer.innerHTML = '';
        selectedTimeInput.value = '';
        state.selectedTimeSlot = null;
        updateNextButton(1);

        if (!orgId) return;

        // Populate service types
        const types = MockData.serviceTypes[categoryId] || [];
        types.forEach(type => {
            const option = document.createElement('option');
            option.value = type.id;
            option.textContent = i18n.currentLang === 'th' ? type.name.th : type.name.en;
            serviceTypeSelect.appendChild(option);
        });

        serviceTypeSelect.disabled = false;
        i18n.updatePageContent();
    }

    function handleDateChange() {
        const date = bookingDateInput.value;
        const categoryId = categorySelect.value;
        const serviceTypeId = serviceTypeSelect.value;

        timeSlotsContainer.innerHTML = '';
        selectedTimeInput.value = '';
        state.selectedTimeSlot = null;
        timeHelp.hidden = true;
        updateNextButton(2);

        if (!date || !serviceTypeId) {
            timeSlotsSection.hidden = true;
            return;
        }

        // Generate time slots
        const slots = MockData.generateTimeSlots(date, serviceTypeId);
        renderTimeSlots(slots);
        timeSlotsSection.hidden = false;
    }

    function renderTimeSlots(slots) {
        timeSlotsContainer.innerHTML = '';

        slots.forEach(slot => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `time-slot-btn ${slot.status}`;
            btn.dataset.time = slot.time;
            btn.dataset.status = slot.status;
            if (slot.queueNumber) btn.dataset.queue = slot.queueNumber;

            btn.innerHTML = `
                <span>${slot.time}</span>
                <span class="time-slot-status">${getSlotStatusText(slot.status)}</span>
            `;

            if (slot.status === 'available') {
                btn.addEventListener('click', () => selectTimeSlot(slot.time, btn));
            }

            timeSlotsContainer.appendChild(btn);
        });
    }

    function getSlotStatusText(status) {
        const texts = {
            th: { available: 'ว่าง', booked: 'เต็ม' },
            en: { available: 'Available', booked: 'Booked' }
        };
        return texts[i18n.currentLang]?.[status] || status;
    }

    function selectTimeSlot(time, btn) {
        // Remove previous selection
        timeSlotsContainer.querySelectorAll('.time-slot-btn.selected').forEach(b => {
            b.classList.remove('selected');
        });

        // Add selection
        btn.classList.add('selected');
        state.selectedTimeSlot = time;
        selectedTimeInput.value = time;
        timeHelp.hidden = true;
        updateNextButton(2);
    }

    function formatIDCard(e) {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 13) value = value.slice(0, 13);
        e.target.value = value;
    }

    function goToStep(step) {
        if (step < 1 || step > 4) return;

        // Validate current step before moving forward
        if (step > state.currentStep && !validateStep(state.currentStep)) {
            return;
        }

        // Update step visibility
        steps.forEach(s => {
            s.hidden = parseInt(s.dataset.step) !== step;
        });

        // Update progress indicator
        progressSteps.forEach((ps, index) => {
            const stepNum = index + 1;
            ps.classList.toggle('active', stepNum === step);
            ps.classList.toggle('completed', stepNum < step);
        });

        // Update URL
        Utils.setURLParam('step', step);

        // Scroll to top of form
        form.scrollIntoView({ behavior: 'smooth', block: 'start' });

        // Focus first input in new step
        const activeStep = form.querySelector(`.form-step[data-step="${step}"]`);
        if (activeStep) {
            const firstInput = activeStep.querySelector('input:not([type="hidden"]), select');
            if (firstInput) firstInput.focus();
        }

        // Update summary if going to step 4
        if (step === 4) {
            updateSummary();
        }

        state.currentStep = step;
    }

    function validateStep(step) {
        switch (step) {
            case 1:
                if (!categorySelect.value) {
                    Toast.error(i18n.t('error'), i18n.t('select_organization'));
                    categorySelect.focus();
                    return false;
                }
                if (!organizationSelect.value) {
                    Toast.error(i18n.t('error'), i18n.t('select_organization'));
                    organizationSelect.focus();
                    return false;
                }
                if (!serviceTypeSelect.value) {
                    Toast.error(i18n.t('error'), i18n.t('select_service_type'));
                    serviceTypeSelect.focus();
                    return false;
                }
                return true;

            case 2:
                if (!bookingDateInput.value) {
                    Toast.error(i18n.t('error'), i18n.t('select_date'));
                    bookingDateInput.focus();
                    return false;
                }
                if (!state.selectedTimeSlot) {
                    Toast.error(i18n.t('error'), i18n.t('select_time'));
                    return false;
                }
                return true;

            case 3:
                return validateStep3();

            default:
                return true;
        }
    }

    function validateStep3() {
        const idCard = idCardInput.value.trim();
        const firstName = document.getElementById('firstName').value.trim();
        const lastName = document.getElementById('lastName').value.trim();
        const orgName = document.getElementById('organizationName').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const email = document.getElementById('email').value.trim();
        const termsAgree = document.getElementById('termsAgree').checked;

        Validator.clearErrors(form);

        let isValid = true;

        if (!idCard) {
            Validator.setFieldError(idCardInput, i18n.t('required'));
            isValid = false;
        } else if (!Utils.validateThaiID(idCard)) {
            Validator.setFieldError(idCardInput, 'เลขบัตรประชาชนไม่ถูกต้อง');
            isValid = false;
        }

        if (!firstName) {
            Validator.setFieldError(document.getElementById('firstName'), i18n.t('required'));
            isValid = false;
        }

        if (!lastName) {
            Validator.setFieldError(document.getElementById('lastName'), i18n.t('required'));
            isValid = false;
        }

        if (!orgName) {
            Validator.setFieldError(document.getElementById('organizationName'), i18n.t('required'));
            isValid = false;
        }

        if (!phone) {
            Validator.setFieldError(document.getElementById('phone'), i18n.t('required'));
            isValid = false;
        } else if (!Utils.validateThaiPhone(phone)) {
            Validator.setFieldError(document.getElementById('phone'), 'เบอร์โทรศัพท์ไม่ถูกต้อง (ต้องเป็น 10 หลัก เริ่มต้นด้วย 0)');
            isValid = false;
        }

        if (email && !Utils.validateEmail(email)) {
            Validator.setFieldError(document.getElementById('email'), 'อีเมลไม่ถูกต้อง');
            isValid = false;
        }

        if (!termsAgree) {
            Toast.error(i18n.t('error'), i18n.t('terms_agree'));
            isValid = false;
        }

        if (!isValid) {
            Toast.error(i18n.t('error'), 'กรุณากรอกข้อมูลให้ครบถ้วนและถูกต้อง');
        }

        return isValid;
    }

    function updateNextButton(step) {
        const nextBtn = form.querySelector(`.btn-next[data-next="${step + 1}"]`);
        if (!nextBtn) return;

        let canProceed = false;

        switch (step) {
            case 1:
                canProceed = categorySelect.value && organizationSelect.value && serviceTypeSelect.value;
                break;
            case 2:
                canProceed = bookingDateInput.value && state.selectedTimeSlot;
                break;
            case 3:
                // Will be validated on click
                canProceed = true;
                break;
        }

        nextBtn.disabled = !canProceed;
    }

    function updateSummary() {
        const categoryId = categorySelect.value;
        const orgId = organizationSelect.value;
        const serviceTypeId = serviceTypeSelect.value;
        const date = bookingDateInput.value;
        const time = state.selectedTimeSlot;

        const category = MockData.categories.find(c => c.id === categoryId);
        const org = category ? MockData.organizations[categoryId].find(o => o.id === orgId) : null;
        const serviceType = category ? MockData.serviceTypes[categoryId].find(s => s.id === serviceTypeId) : null;

        const lang = i18n.currentLang;

        document.getElementById('summary-organization').textContent = org ? org.name[lang] : '-';
        document.getElementById('summary-serviceType').textContent = serviceType ? serviceType.name[lang] : '-';
        document.getElementById('summary-date').textContent = date ? Utils.formatDateTH(date) : '-';
        document.getElementById('summary-time').textContent = time || '-';
        document.getElementById('summary-idCard').textContent = idCardInput.value || '-';
        document.getElementById('summary-name').textContent =
            `${document.getElementById('firstName').value} ${document.getElementById('lastName').value}` || '-';
        document.getElementById('summary-orgName').textContent = document.getElementById('organizationName').value || '-';
        document.getElementById('summary-phone').textContent = Utils.formatPhone(document.getElementById('phone').value) || '-';
        document.getElementById('summary-email').textContent = document.getElementById('email').value || '-';
    }

    async function handleSubmit(e) {
        e.preventDefault();

        if (!validateStep(3)) return;

        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span class="spinner" style="width: 20px; height: 20px; border-width: 2px;"></span> ${i18n.t('loading')}`;

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        // Create booking
        const booking = {
            id: Utils.uid('bk_'),
            refCode: MockData.generateRefCode(),
            category: categorySelect.value,
            organization: organizationSelect.value,
            serviceType: serviceTypeSelect.value,
            date: bookingDateInput.value,
            time: state.selectedTimeSlot,
            idCard: idCardInput.value.trim(),
            firstName: document.getElementById('firstName').value.trim(),
            lastName: document.getElementById('lastName').value.trim(),
            organizationName: document.getElementById('organizationName').value.trim(),
            phone: document.getElementById('phone').value.trim(),
            email: document.getElementById('email').value.trim(),
            status: 'waiting',
            createdAt: new Date().toISOString()
        };

        MockData.saveBooking(booking);

        // Show success modal
        refCodeDisplay.textContent = booking.refCode;
        successModal.hidden = false;
        successModal.classList.add('show');

        // Focus for accessibility
        setTimeout(() => printTicketBtn.focus(), 100);

        submitBtn.disabled = false;
        submitBtn.textContent = i18n.t('confirm');

        Toast.success(i18n.t('booking_success'));
    }

    function handlePrintTicket() {
        // Create printable ticket
        const booking = {
            refCode: refCodeDisplay.textContent,
            organization: document.getElementById('summary-organization').textContent,
            serviceType: document.getElementById('summary-serviceType').textContent,
            date: document.getElementById('summary-date').textContent,
            time: document.getElementById('summary-time').textContent,
            idCard: document.getElementById('summary-idCard').textContent,
            name: document.getElementById('summary-name').textContent,
            orgName: document.getElementById('summary-orgName').textContent,
            phone: document.getElementById('summary-phone').textContent
        };

        printTicket(booking);
    }
}

// Print ticket function
function printTicket(booking) {
    const printWindow = window.open('', '_blank');
    const lang = i18n.currentLang;

    const labels = {
        th: {
            title: 'ใบจองคิวออนไลน์',
            ref: 'รหัสอ้างอิง',
            org: 'หน่วยบริการ',
            service: 'ประเภทงาน',
            date: 'วันที่จอง',
            time: 'เวลาจอง',
            id: 'เลขบัตรประชาชน',
            name: 'ชื่อ-นามสกุล',
            orgName: 'หน่วยงาน/สังกัด',
            phone: 'เบอร์โทรศัพท์',
            note: 'กรุณามาพร้อมบัตรประชาชนและใบจองนี้ ก่อนเวลาจอง 10 นาที',
            footer: 'ระบบจองคิวออนไลน์ กรมสนับสนุนบริการสุขภาพ'
        },
        en: {
            title: 'Online Queue Ticket',
            ref: 'Reference Code',
            org: 'Service Unit',
            service: 'Service Type',
            date: 'Booking Date',
            time: 'Booking Time',
            id: 'ID Card Number',
            name: 'Name',
            orgName: 'Organization',
            phone: 'Phone',
            note: 'Please bring your ID card and this ticket 10 minutes before your appointment time.',
            footer: 'Online Queue System, Dept. of Health Service Support'
        }
    };

    const t = labels[lang] || labels.th;

    printWindow.document.write(`
        <!DOCTYPE html>
        <html lang="${lang}">
        <head>
            <meta charset="UTF-8">
            <title>${t.title}</title>
            <style>
                @page { margin: 15mm; size: A5; }
                body { font-family: 'Sarabun', sans-serif; font-size: 14px; line-height: 1.6; color: #000; }
                .ticket { border: 2px solid #1e4d8c; border-radius: 8px; padding: 20px; max-width: 480px; margin: 0 auto; }
                .header { text-align: center; border-bottom: 2px solid #1e4d8c; padding-bottom: 15px; margin-bottom: 20px; }
                .logo { color: #1e4d8c; font-weight: bold; font-size: 18px; margin-bottom: 5px; }
                .title { font-size: 20px; font-weight: bold; color: #1e4d8c; margin: 10px 0; }
                .ref-code { font-family: monospace; font-size: 28px; font-weight: bold; color: #1e4d8c; letter-spacing: 4px; text-align: center; background: #e8f0fe; padding: 15px; border-radius: 8px; margin: 15px 0; }
                .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
                .info-item { padding: 8px 0; border-bottom: 1px dashed #ccc; }
                .info-label { font-weight: bold; color: #333; font-size: 12px; text-transform: uppercase; }
                .info-value { font-size: 14px; }
                .note { background: #fff8e1; border: 1px solid #ffecb3; border-radius: 4px; padding: 12px; margin-top: 20px; font-size: 12px; color: #f57f17; }
                .footer { text-align: center; margin-top: 20px; font-size: 11px; color: #666; border-top: 1px dashed #ccc; padding-top: 10px; }
                @media print { body { margin: 0; } .no-print { display: none; } }
            </style>
        </head>
        <body>
            <div class="ticket">
                <div class="header">
                    <div class="logo">กระทรวงสาธารณสุข</div>
                    <div style="font-size: 12px; color: #666;">กรมสนับสนุนบริการสุขภาพ</div>
                    <div class="title">${t.title}</div>
                </div>
                <div class="ref-code">${booking.refCode}</div>
                <div class="info-grid">
                    <div class="info-item"><div class="info-label">${t.org}</div><div class="info-value">${booking.organization}</div></div>
                    <div class="info-item"><div class="info-label">${t.service}</div><div class="info-value">${booking.serviceType}</div></div>
                    <div class="info-item"><div class="info-label">${t.date}</div><div class="info-value">${booking.date}</div></div>
                    <div class="info-item"><div class="info-label">${t.time}</div><div class="info-value">${booking.time}</div></div>
                    <div class="info-item"><div class="info-label">${t.id}</div><div class="info-value">${booking.idCard}</div></div>
                    <div class="info-item"><div class="info-label">${t.name}</div><div class="info-value">${booking.name}</div></div>
                    <div class="info-item"><div class="info-label">${t.orgName}</div><div class="info-value">${booking.orgName}</div></div>
                    <div class="info-item"><div class="info-label">${t.phone}</div><div class="info-value">${booking.phone}</div></div>
                </div>
                <div class="note">${t.note}</div>
                <div class="footer">${t.footer}</div>
            </div>
            <script>window.onload = function() { window.print(); window.onafterprint = function() { window.close(); }; }</script>
        </body>
        </html>
    `);
    printWindow.document.close();
}

// Initialize date formatting utility if not exists
if (!Utils.formatDateTH) {
    Utils.formatDateTH = function(dateStr) {
        const date = new Date(dateStr + 'T00:00:00');
        return date.toLocaleDateString('th-TH', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    };
}