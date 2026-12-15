/**
 * MOPH Queue System - FAQ Page JavaScript
 * Handles FAQ data, search, filtering, and accordion behavior
 */

document.addEventListener('DOMContentLoaded', () => {
    initFAQPage();
});

function initFAQPage() {
    const faqList = document.getElementById('faq-list');
    const faqSearch = document.getElementById('faq-search');
    const categoryBtns = document.querySelectorAll('.faq-category-btn');
    const noResults = document.getElementById('faq-no-results');

    // FAQ Data
    const faqData = [
        {
            id: 1,
            category: 'booking',
            question: { th: 'จองคิวล่วงหน้าได้กี่วัน?', en: 'How many days in advance can I book?' },
            answer: { th: 'สามารถจองคิวล่วงหน้าได้ 7 วันทำการ (ไม่นับวันเสาร์-อาทิตย์ และวันหยุดนักขัตฤกษ์)', en: 'Up to 7 working days in advance (excluding weekends and holidays)' }
        },
        {
            id: 2,
            category: 'booking',
            question: { th: 'จองคิวได้กี่คิวต่อคน?', en: 'How many queues per person?' },
            answer: { th: 'จองล่วงหน้าได้ 1 คิวต่อ 1 คน', en: 'Maximum 1 queue per person in advance' }
        },
        {
            id: 3,
            category: 'booking',
            question: { th: 'ลืมรหัสอ้างอิงทำไง?', en: 'What if I forget my reference code?' },
            answer: { th: 'หากลืมรหัสอ้างอิง ไม่สามารถดึงข้อมูลคืนมาได้ กรุณาจองคิวใหม่', en: 'If you forget the reference code, data cannot be retrieved. Please book a new queue.' }
        },
        {
            id: 4,
            category: 'manage',
            question: { th: 'มาสาย 10 นาที จะยังรับบริการได้ไหม?', en: 'What if I am 10 minutes late?' },
            answer: { th: 'หากมาสายเกินเวลาจอง 10 นาที ถือว่าเสียสิทธิ์การจอง ทันที ต้องรับบัตรคิว ณ หน่วยบริการตามปกติ', en: 'Late >10 minutes = forfeited queue. Must get a new ticket at the service unit.' }
        },
        {
            id: 5,
            category: 'manage',
            question: { th: 'สามารถมอบอำนาจคนอื่นไปรับบริการแทนได้ไหม?', en: 'Can someone else go on my behalf?' },
            answer: { th: 'ไม่สามารถ ให้บริการเฉพาะบุคคลที่มีชื่อตรงตามที่จองมาเท่านั้น', en: 'No. Service only for the person named in the booking.' }
        },
        {
            id: 6,
            category: 'manage',
            question: { th: 'เลื่อนคิวได้กี่ครั้ง?', en: 'How many times can I reschedule?' },
            answer: { th: 'สามารถเลื่อนคิวได้ ไม่จำกัดจำนวนครั้ง แต่ต้องเลื่อนก่อนวันที่ขอรับบริการอย่างน้อย 1 วัน และสามารถเลื่อนล่วงหน้าออกไปได้ 7 วัน', en: 'Can reschedule unlimited times but must be at least 1 day before, up to 7 days ahead.' }
        },
        {
            id: 7,
            category: 'manage',
            question: { th: 'ยกเลิกคิวแล้วสามารถจองใหม่ได้ทันทีไหม?', en: 'Can I book again immediately after cancelling?' },
            answer: { th: 'ได้ สามารถจองคิวใหม่ได้ทันทีหลังจากยกเลิกคิวเดิมเสร็จสิ้น', en: 'Yes, you can book a new queue immediately after cancellation.' }
        },
        {
            id: 8,
            category: 'general',
            question: { th: 'ระบบเปิดบริการกี่โมงถึงกี่โมง?', en: 'What are the system hours?' },
            answer: { th: 'ระบบจองคิวออนไลน์ให้บริการตลอด 24 ชั่วโมง ยกเว้นวันเสาร์-อาทิตย์ เวลา 02.00-04.00 น. ที่ปิดปรับปรุงระบบ', en: 'Online queue booking is available 24/7 except Sat-Sun 02:00-04:00 for maintenance.' }
        },
        {
            id: 9,
            category: 'general',
            question: { th: 'ต้องจ่ายเงินผ่านระบบไหม?', en: 'Do I need to pay through the system?' },
            answer: { th: 'ไม่ต้องจ่ายเงินผ่านระบบจองคิว การชำระเงินจะทำที่หน่วยบริการตามปกติ', en: 'No payment through the queue system. Payment is made at the service unit as usual.' }
        },
        {
            id: 10,
            category: 'general',
            question: { th: 'เข้าระบบไม่ได้ทำไง?', en: 'Cannot access the system?' },
            answer: { th: 'ลองล้าง Cache/Cookie ของเบราว์เซอร์ หรือลองเปลี่ยนเบราว์เซอร์ ถ้ายังไม่ได้ ติดต่อฝ่ายสนับสนุนที่ 0-2590-1000', en: 'Try clearing browser cache/cookies or use a different browser. If still not working, contact support at 0-2590-1000.' }
        },
        {
            id: 11,
            category: 'booking',
            question: { th: 'กรอกเลขบัตรประชาชนผิดทำไง?', en: 'What if I enter wrong ID card number?' },
            answer: { th: 'หากกรอกเลขบัตรประชาชนผิด จะไม่สามารถค้นหาข้อมูลการจองได้ กรุณาจองคิวใหม่ด้วยเลขบัตรประชาชนที่ถูกต้อง', en: 'If ID card number is wrong, booking data cannot be found. Please book again with correct ID.' }
        },
        {
            id: 12,
            category: 'general',
            question: { th: 'รองรับการจองผ่านมือถือได้ไหม?', en: 'Does it support mobile booking?' },
            answer: { th: 'รองรับครับ ระบบสามารถใช้งานผ่านมือถือ แท็บเล็ต และคอมพิวเตอร์ได้ทุกอุปกรณ์', en: 'Yes, the system works on mobile, tablet, and desktop devices.' }
        }
    ];

    let currentCategory = 'all';
    let searchQuery = '';

    // Render FAQ
    function renderFAQ() {
        const lang = i18n.currentLang;

        // Filter FAQs
        const filtered = faqData.filter(faq => {
            const matchesCategory = currentCategory === 'all' || faq.category === currentCategory;
            const q = faq.question[lang] || faq.question.th;
            const a = faq.answer[lang] || faq.answer.th;
            const matchesSearch = searchQuery === '' ||
                q.toLowerCase().includes(searchQuery.toLowerCase()) ||
                a.toLowerCase().includes(searchQuery.toLowerCase());
            return matchesCategory && matchesSearch;
        });

        // Show/hide no results
        if (filtered.length === 0) {
            faqList.innerHTML = '';
            noResults.hidden = false;
        } else {
            noResults.hidden = true;
            faqList.innerHTML = filtered.map(faq => `
                <details class="faq-item" data-category="${faq.category}">
                    <summary class="faq-question">
                        ${Utils.sanitizeHTML(faq.question[lang] || faq.question.th)}
                    </summary>
                    <div class="faq-answer">
                        ${Utils.sanitizeHTML(faq.answer[lang] || faq.answer.th)}
                    </div>
                </details>
            `).join('');
        }
    }

    // Category filter
    categoryBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            categoryBtns.forEach(b => {
                b.classList.remove('active');
                b.setAttribute('aria-selected', 'false');
            });
            btn.classList.add('active');
            btn.setAttribute('aria-selected', 'true');
            currentCategory = btn.dataset.category;
            renderFAQ();
        });
    });

    // Search with debounce
    const debouncedSearch = Utils.debounce((value) => {
        searchQuery = value.trim();
        renderFAQ();
    }, 300);

    faqSearch.addEventListener('input', (e) => {
        debouncedSearch(e.target.value);
    });

    // Clear search on Escape
    faqSearch.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            faqSearch.value = '';
            searchQuery = '';
            renderFAQ();
            faqSearch.blur();
        }
    });

    // Accordion: close others when one opens (optional)
    faqList.addEventListener('toggle', (e) => {
        if (e.target.classList.contains('faq-item') && e.target.open) {
            // Close other open items in same category (optional UX)
            // faqList.querySelectorAll('.faq-item[open]').forEach(item => {
            //     if (item !== e.target) item.open = false;
            // });
        }
    });

    // Initial render
    renderFAQ();

    // Re-render on language change
    document.addEventListener('languageChanged', renderFAQ);
}