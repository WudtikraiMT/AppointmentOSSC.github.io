/**
 * MOPH Queue System - Manage Page JavaScript
 * Handles search, cancel, reschedule, and print booking
 */

document.addEventListener('DOMContentLoaded', () => {
    initManagePage();
});

function initManagePage() {
    const searchForm = document.getElementById('search-form');
    const bookingResult = document.getElementById('booking-result');
    const notFound = document.getElementById('not-found');
    const searchAgainBtn = document.getElementById('search-again');

    const cancelBtn = document.getElementById('cancel-btn');
    const rescheduleBtn = document.getElementById('reschedule-btn');
    const printBtn = document.getElementById('print-btn');

    const rescheduleForm = document.getElementById('reschedule-form');
    const rescheduleFormInner = document.getElementById('reschedule-form-inner');
    const rescheduleCancelBtn = document.getElementById('reschedule-cancel');
    const rescheduleSubmitBtn = document.getElementById('reschedule-submit');
    const newDateInput = document.getElementById('newDate');
    const newTimeSlotsContainer = document.getElementById('new-time-slots');
    const newTimeSlotsSection = document.getElementById('new-time-slots-section');
    const newSelectedTimeInput = document.getElementById('newSelectedTime');

    let currentBooking = null;
    let selectedNewTimeSlot = null;

    // Set date constraints for reschedule
    setRescheduleDateConstraints();

    // Format ID card input
    const searchIdCard = document.getElementById('searchIdCard');
    searchIdCard.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        if (value.length > 13) value = value.slice(0, 13);
        e.target.value = value;
    });

    // Format ref code input (uppercase)
    const searchRefCode = document.getElementById('searchRefCode');
    searchRefCode.addEventListener('input', (e) => {
        e.target.value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    });

    // Search form submit
    searchForm.addEventListener('submit', handleSearch);

    // Search again
    searchAgainBtn.addEventListener('click', () => {
        bookingResult.hidden = true;
        notFound.hidden = true;
        searchForm.reset();
        searchIdCard.focus();
    });

    // Cancel booking
    cancelBtn.addEventListener('click', handleCancel);

    // Reschedule booking
    rescheduleBtn.addEventListener('click', () => {
        showRescheduleForm();
    });

    // Print ticket
    printBtn.addEventListener('click', () => {
        if (currentBooking) {
            printTicket(currentBooking);
        }
    });

    // Reschedule form events
    newDateInput.addEventListener('change', handleNewDateChange);
    rescheduleCancelBtn.addEventListener('click', hideRescheduleForm);
    rescheduleFormInner.addEventListener('submit', handleRescheduleSubmit);

    function setRescheduleDateConstraints() {
        const today = new Date();
        const maxDate = new Date();
        maxDate.setDate(today.getDate() + 14);

        newDateInput.min = Utils.formatDateISO(today);
        newDateInput.max = Utils.formatDateISO(maxDate);
    }

    async function handleSearch(e) {
        e.preventDefault();

        const idCard = searchIdCard.value.trim();
        const refCode = searchRefCode.value.trim().toUpperCase();

        if (!idCard || !refCode) {
            Toast.error(i18n.t('error'), i18n.t('required'));
            return;
        }

        if (!Utils.validateThaiID(idCard)) {
            Toast.error(i18n.t('error'), 'เลขบัตรประชาชนไม่ถูกต้อง');
            searchIdCard.focus();
            return;
        }

        if (refCode.length !== 6) {
            Toast.error(i18n.t('error'), 'รหัสอ้างอิงต้องเป็น 6 ตัวอักษร');
            searchRefCode.focus();
            return;
        }

        Loading.show(i18n.t('loading'));

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 800));

        const booking = MockData.findBooking(idCard, refCode);

        Loading.hide();

        if (booking) {
            currentBooking = booking;
            showBookingResult(booking);
            notFound.hidden = true;
        } else {
            currentBooking = null;
            bookingResult.hidden = true;
            notFound.hidden = false;
            Toast.error(i18n.t('error'), i18n.t('no_booking_found'));
        }
    }

    function showBookingResult(booking) {
        const lang = i18n.currentLang;

        // Update status badge
        const statusBadge = document.getElementById('status-badge');
        statusBadge.className = `status-badge status-${booking.status}`;
        statusBadge.textContent = getStatusText(booking.status);

        // Update info
        document.getElementById('result-refCode').textContent = booking.refCode;
        document.getElementById('result-organization').textContent = getOrganizationName(booking.category, booking.organization);
        document.getElementById('result-serviceType').textContent = getServiceTypeName(booking.category, booking.serviceType);
        document.getElementById('result-date').textContent = Utils.formatDateTH(booking.date);
        document.getElementById('result-time').textContent = booking.time;
        document.getElementById('result-idCard').textContent = formatIDCardDisplay(booking.idCard);
        document.getElementById('result-name').textContent = `${booking.firstName} ${booking.lastName}`;
        document.getElementById('result-orgName').textContent = booking.organizationName;
        document.getElementById('result-phone').textContent = Utils.formatPhone(booking.phone);
        document.getElementById('result-email').textContent = booking.email || '-';

        // Enable/disable action buttons based on status
        const isCancelled = booking.status === 'cancelled';
        const isServed = booking.status === 'served';

        cancelBtn.disabled = isCancelled || isServed;
        rescheduleBtn.disabled = isCancelled || isServed;
        printBtn.disabled = false; // Always allow print

        if (isCancelled || isServed) {
            cancelBtn.classList.add('btn-disabled');
            rescheduleBtn.classList.add('btn-disabled');
        } else {
            cancelBtn.classList.remove('btn-disabled');
            rescheduleBtn.classList.remove('btn-disabled');
        }

        bookingResult.hidden = false;
        bookingResult.scrollIntoView({ behavior: 'smooth', block: 'start' });
        hideRescheduleForm();
    }

    function getStatusText(status) {
        const texts = {
            th: {
                waiting: 'รอรับบริการ',
                served: 'รับบริการแล้ว',
                cancelled: 'ยกเลิกแล้ว',
                rescheduled: 'เลื่อนคิวแล้ว'
            },
            en: {
                waiting: 'Waiting',
                served: 'Served',
                cancelled: 'Cancelled',
                rescheduled: 'Rescheduled'
            }
        };
        return texts[i18n.currentLang]?.[status] || status;
    }

    function getOrganizationName(categoryId, orgId) {
        const orgs = MockData.organizations[categoryId] || [];
        const org = orgs.find(o => o.id === orgId);
        return org ? org.name[i18n.currentLang] : '-';
    }

    function getServiceTypeName(categoryId, serviceTypeId) {
        const types = MockData.serviceTypes[categoryId] || [];
        const type = types.find(t => t.id === serviceTypeId);
        return type ? type.name[i18n.currentLang] : '-';
    }

    function formatIDCardDisplay(idCard) {
        // Format as x-xxxx-xxxxx-xx-x
        if (idCard.length === 13) {
            return `${idCard[0]} ${idCard.slice(1,5)} ${idCard.slice(5,10)} ${idCard.slice(10,12)} ${idCard[12]}`;
        }
        return idCard;
    }

    async function handleCancel() {
        if (!currentBooking) return;

        const confirmed = await Modal.confirm(
            i18n.t('confirm_cancel'),
            i18n.t('action_cancel'),
            { type: 'danger' }
        );

        if (!confirmed) return;

        Loading.show(i18n.t('loading'));

        await new Promise(resolve => setTimeout(resolve, 800));

        const updated = MockData.updateBooking(currentBooking.idCard, currentBooking.refCode, {
            status: 'cancelled',
            cancelledAt: new Date().toISOString()
        });

        Loading.hide();

        if (updated) {
            currentBooking = updated;
            showBookingResult(updated);
            Toast.success(i18n.t('cancel_success'));
        } else {
            Toast.error(i18n.t('error'), i18n.t('error'));
        }
    }

    function showRescheduleForm() {
        if (!currentBooking) return;

        // Reset form
        rescheduleFormInner.reset();
        newTimeSlotsContainer.innerHTML = '';
        newTimeSlotsSection.hidden = true;
        newSelectedTimeInput.value = '';
        selectedNewTimeSlot = null;
        rescheduleSubmitBtn.disabled = true;

        // Set date constraints (can't reschedule to past)
        const today = new Date();
        const bookingDate = new Date(currentBooking.date);
        const minDate = bookingDate > today ? bookingDate : today;
        newDateInput.min = Utils.formatDateISO(minDate);

        const maxDate = new Date();
        maxDate.setDate(today.getDate() + 14);
        newDateInput.max = Utils.formatDateISO(maxDate);

        rescheduleForm.hidden = false;
        rescheduleForm.scrollIntoView({ behavior: 'smooth', block: 'start' });

        // Focus date input
        setTimeout(() => newDateInput.focus(), 100);
    }

    function hideRescheduleForm() {
        rescheduleForm.hidden = true;
    }

    async function handleNewDateChange() {
        const date = newDateInput.value;
        newTimeSlotsContainer.innerHTML = '';
        newTimeSlotsSection.hidden = true;
        newSelectedTimeInput.value = '';
        selectedNewTimeSlot = null;
        rescheduleSubmitBtn.disabled = true;

        if (!date || !currentBooking) return;

        const slots = MockData.generateTimeSlots(date, currentBooking.serviceType);

        // Filter out the current time slot on the same date
        const availableSlots = slots.filter(s =>
            s.status === 'available' || (s.time === currentBooking.time && s.status === 'booked')
        );

        renderNewTimeSlots(availableSlots);
        newTimeSlotsSection.hidden = false;
    }

    function renderNewTimeSlots(slots) {
        newTimeSlotsContainer.innerHTML = '';

        slots.forEach(slot => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `time-slot-btn ${slot.status}`;
            btn.dataset.time = slot.time;
            btn.dataset.status = slot.status;
            if (slot.queueNumber) btn.dataset.queue = slot.queueNumber;

            const isCurrentSlot = slot.time === currentBooking.time && slot.status === 'booked';
            if (isCurrentSlot) {
                btn.classList.add('current-slot');
            }

            btn.innerHTML = `
                <span>${slot.time}</span>
                <span class="time-slot-status">${getSlotStatusText(slot.status)}${isCurrentSlot ? ' (คิวปัจจุบัน)' : ''}</span>
            `;

            if (slot.status === 'available' || isCurrentSlot) {
                btn.addEventListener('click', () => selectNewTimeSlot(slot.time, btn));
            }

            newTimeSlotsContainer.appendChild(btn);
        });
    }

    function selectNewTimeSlot(time, btn) {
        newTimeSlotsContainer.querySelectorAll('.time-slot-btn.selected').forEach(b => {
            b.classList.remove('selected');
        });

        btn.classList.add('selected');
        selectedNewTimeSlot = time;
        newSelectedTimeInput.value = time;
        rescheduleSubmitBtn.disabled = false;
    }

    async function handleRescheduleSubmit(e) {
        e.preventDefault();

        const newDate = newDateInput.value;
        const newTime = selectedNewTimeSlot;

        if (!newDate || !newTime) {
            Toast.error(i18n.t('error'), i18n.t('select_date') + ' / ' + i18n.t('select_time'));
            return;
        }

        Loading.show(i18n.t('loading'));

        await new Promise(resolve => setTimeout(resolve, 800));

        const updated = MockData.updateBooking(currentBooking.idCard, currentBooking.refCode, {
            date: newDate,
            time: newTime,
            status: 'rescheduled',
            rescheduledAt: new Date().toISOString(),
            previousDate: currentBooking.date,
            previousTime: currentBooking.time
        });

        Loading.hide();

        if (updated) {
            currentBooking = updated;
            hideRescheduleForm();
            showBookingResult(updated);
            Toast.success(i18n.t('reschedule_success'));
        } else {
            Toast.error(i18n.t('error'), i18n.t('error'));
        }
    }

    // Print ticket function (shared with booking.js)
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
                status: 'สถานะ',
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
                status: 'Status',
                note: 'Please bring your ID card and this ticket 10 minutes before your appointment time.',
                footer: 'Online Queue System, Dept. of Health Service Support'
            }
        };

        const t = labels[lang] || labels.th;

        const orgName = getOrganizationName(booking.category, booking.organization);
        const serviceTypeName = getServiceTypeName(booking.category, booking.serviceType);
        const statusText = getStatusText(booking.status);

        printWindow.document.write(`
            <!DOCTYPE html>
            <html lang="${lang}">
            <head>
                <meta charset="UTF-8">
                <title>${t.title} - ${booking.refCode}</title>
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
                    .status-badge { display: inline-block; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-weight: bold; }
                    .status-waiting { background: #fff8e1; color: #f57f17; border: 1px solid #ffecb3; }
                    .status-served { background: #e8f5e9; color: #2e7d32; border: 1px solid #c8e6c9; }
                    .status-cancelled { background: #f5f5f5; color: #757575; border: 1px solid #e0e0e0; }
                    .status-rescheduled { background: #e3f2fd; color: #1565c0; border: 1px solid #bbdefb; }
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
                        <div class="info-item"><div class="info-label">${t.ref}</div><div class="info-value">${booking.refCode}</div></div>
                        <div class="info-item"><div class="info-label">${t.status}</div><div class="info-value"><span class="status-badge status-${booking.status}">${statusText}</span></div></div>
                        <div class="info-item"><div class="info-label">${t.org}</div><div class="info-value">${orgName}</div></div>
                        <div class="info-item"><div class="info-label">${t.service}</div><div class="info-value">${serviceTypeName}</div></div>
                        <div class="info-item"><div class="info-label">${t.date}</div><div class="info-value">${Utils.formatDateTH(booking.date)}</div></div>
                        <div class="info-item"><div class="info-label">${t.time}</div><div class="info-value">${booking.time}</div></div>
                        <div class="info-item"><div class="info-label">${t.id}</div><div class="info-value">${formatIDCardDisplay(booking.idCard)}</div></div>
                        <div class="info-item"><div class="info-label">${t.name}</div><div class="info-value">${booking.firstName} ${booking.lastName}</div></div>
                        <div class="info-item"><div class="info-label">${t.orgName}</div><div class="info-value">${booking.organizationName}</div></div>
                        <div class="info-item"><div class="info-label">${t.phone}</div><div class="info-value">${Utils.formatPhone(booking.phone)}</div></div>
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
}