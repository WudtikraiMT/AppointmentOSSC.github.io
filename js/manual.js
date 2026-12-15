/**
 * MOPH Queue System - Manual Page JavaScript
 * Handles TOC active state, smooth scroll, and PDF download
 */

document.addEventListener('DOMContentLoaded', () => {
    initManualPage();
});

function initManualPage() {
    const tocLinks = document.querySelectorAll('.toc-link');
    const sections = document.querySelectorAll('.manual-step[id]');
    const downloadBtn = document.getElementById('download-pdf');

    // Smooth scroll for TOC links
    tocLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;

                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });

                    // Update active state
                    updateActiveToc(link);

                    // Focus for accessibility
                    target.setAttribute('tabindex', '-1');
                    target.focus({ preventScroll: true });
                }
            }
        });
    });

    // IntersectionObserver for active TOC highlighting
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                const activeLink = document.querySelector(`.toc-link[href="#${id}"]`);
                if (activeLink) {
                    updateActiveToc(activeLink);
                }
            }
        });
    }, {
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0
    });

    sections.forEach(section => observer.observe(section));

    function updateActiveToc(activeLink) {
        tocLinks.forEach(link => link.classList.remove('active'));
        activeLink.classList.add('active');
    }

    // PDF Download (generates printable version)
    if (downloadBtn) {
        downloadBtn.addEventListener('click', generatePDF);
    }

    function generatePDF() {
        // Create a print-friendly version and trigger print dialog
        const printWindow = window.open('', '_blank');
        const lang = i18n.currentLang;

        const labels = {
            th: {
                title: 'คู่มือการใช้งานระบบจองคิวออนไลน์',
                step1: 'ขั้นตอนที่ 1: เข้าสู่ระบบจองคิว',
                step2: 'ขั้นตอนที่ 2: เลือกหน่วยบริการและประเภทงาน',
                step3: 'ขั้นตอนที่ 3: เลือกวันที่และเวลาจอง',
                step4: 'ขั้นตอนที่ 4: กรอกข้อมูลผู้จอง',
                step5: 'ขั้นตอนที่ 5: ยืนยันและรับรหัสอ้างอิง',
                step6: 'ขั้นตอนที่ 6: พิมพ์ใบจองคิว',
                manage: 'จัดการคิว (ยกเลิก/เลื่อน/พิมพ์ใบคิว)',
                faq: 'คำถามที่พบบ่อย (FAQ)',
                contact: 'ติดต่อฝ่ายสนับสนุน',
                download: 'ดาวน์โหลดคู่มือ PDF',
                org: 'กรมสนับสนุนบริการสุขภาพ กระทรวงสาธารณสุข',
                version: 'เวอร์ชัน 1.0.0'
            },
            en: {
                title: 'Online Queue Booking System User Manual',
                step1: 'Step 1: Access Queue Booking',
                step2: 'Step 2: Select Service Unit & Type',
                step3: 'Step 3: Select Date & Time',
                step4: 'Step 4: Enter Booker Details',
                step5: 'Step 5: Confirm & Get Reference',
                step6: 'Step 6: Print Queue Ticket',
                manage: 'Manage Queue (Cancel/Reschedule/Print)',
                faq: 'FAQ',
                contact: 'Contact Support',
                download: 'Download PDF Manual',
                org: 'Dept. of Health Service Support, Ministry of Public Health',
                version: 'Version 1.0.0'
            }
        };

        const t = labels[lang] || labels.th;

        // Get content from sections
        let content = '';
        sections.forEach(section => {
            const heading = section.querySelector('.step-heading');
            const stepContent = section.querySelector('.step-content');
            if (heading && stepContent) {
                content += `
                    <div style="page-break-inside: avoid; margin-bottom: 30px;">
                        <h2 style="color: #1e4d8c; border-bottom: 2px solid #1e4d8c; padding-bottom: 10px; margin-bottom: 20px;">
                            ${heading.innerHTML}
                        </h2>
                        <div style="line-height: 1.8;">
                            ${stepContent.innerHTML}
                        </div>
                    </div>
                `;
            }
        });

        printWindow.document.write(`
            <!DOCTYPE html>
            <html lang="${lang}">
            <head>
                <meta charset="UTF-8">
                <title>${t.title}</title>
                <style>
                    @page { margin: 20mm; size: A4; }
                    body { font-family: 'Sarabun', sans-serif; font-size: 14px; line-height: 1.8; color: #000; }
                    .manual { max-width: 800px; margin: 0 auto; }
                    .header { text-align: center; border-bottom: 3px solid #1e4d8c; padding-bottom: 20px; margin-bottom: 30px; }
                    .logo { color: #1e4d8c; font-weight: bold; font-size: 24px; margin-bottom: 5px; }
                    .org { font-size: 16px; color: #666; margin-bottom: 5px; }
                    .title { font-size: 28px; font-weight: bold; color: #1e4d8c; margin: 20px 0 10px; }
                    .version { font-size: 12px; color: #999; }
                    .step-heading { display: flex; align-items: center; gap: 10px; color: #1e4d8c; }
                    .step-number { background: #1e4d8c; color: white; width: 32px; height: 32px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; flex-shrink: 0; }
                    .step-content { margin-top: 15px; }
                    .btn-text { display: inline-block; padding: 4px 12px; border-radius: 4px; font-weight: bold; font-size: 12px; margin: 2px; }
                    .btn-text.primary { background: #e8f0fe; color: #1e4d8c; }
                    .btn-text.warning { background: #fff8e1; color: #f57f17; }
                    .btn-text.danger { background: #fbe9e7; color: #e53935; }
                    .step-tip, .step-warning { padding: 12px; border-radius: 6px; margin: 15px 0; font-size: 13px; }
                    .step-tip { background: #e3f2fd; border: 1px solid #bbdefb; color: #0d47a1; }
                    .step-warning { background: #fff8e1; border: 1px solid #ffecb3; color: #f57f17; }
                    .step-image-placeholder { min-height: 80px; background: #f5f5f5; border: 2px dashed #ddd; border-radius: 8px; display: flex; align-items: center; justify-content: center; color: #999; font-size: 12px; font-style: italic; margin: 15px 0; }
                    a { color: #1e4d8c; text-decoration: underline; }
                    .footer { text-align: center; margin-top: 40px; padding-top: 20px; border-top: 1px dashed #ccc; font-size: 11px; color: #666; }
                    @media print { body { margin: 0; } .no-print { display: none; } }
                </style>
            </head>
            <body>
                <div class="manual">
                    <div class="header">
                        <div class="logo">กระทรวงสาธารณสุข</div>
                        <div class="org">${t.org}</div>
                        <div class="title">${t.title}</div>
                        <div class="version">${t.version}</div>
                    </div>
                    ${content}
                    <div class="footer">${t.org} | ${t.version}</div>
                </div>
                <script>window.onload = function() { window.print(); window.onafterprint = function() { window.close(); }; }</script>
            </body>
            </html>
        `);
        printWindow.document.close();
    }
}