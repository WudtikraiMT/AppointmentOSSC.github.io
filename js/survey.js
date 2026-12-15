/**
 * MOPH Queue System - Survey Page JavaScript
 * Handles rating selection, character count, and form submission
 */

document.addEventListener('DOMContentLoaded', () => {
    initSurveyPage();
});

function initSurveyPage() {
    const form = document.getElementById('survey-form');
    const thankYou = document.getElementById('thank-you');
    const commentTextarea = document.getElementById('comment');
    const charCount = document.getElementById('char-count');

    if (!form) return;

    // Character counter for comment
    commentTextarea.addEventListener('input', () => {
        const length = commentTextarea.value.length;
        charCount.textContent = length;

        if (length > 900) {
            charCount.style.color = 'var(--color-warning)';
        } else if (length >= 1000) {
            charCount.style.color = 'var(--color-danger)';
        } else {
            charCount.style.color = 'var(--color-text-muted)';
        }
    });

    // Form submission
    form.addEventListener('submit', handleSubmit);

    // Rating label click enhancement
    form.querySelectorAll('.rating-label').forEach(label => {
        label.addEventListener('click', () => {
            // Visual feedback
            label.style.transform = 'scale(0.98)';
            setTimeout(() => {
                label.style.transform = '';
            }, 100);
        });
    });

    async function handleSubmit(e) {
        e.preventDefault();

        // Validate all ratings are selected
        const ratings = ['ratingOverall', 'ratingStaff', 'ratingFacility', 'ratingTime', 'ratingProcess'];
        let allValid = true;

        ratings.forEach(name => {
            const checked = form.querySelector(`input[name="${name}"]:checked`);
            if (!checked) {
                allValid = false;
                // Highlight the section
                const section = form.querySelector(`input[name="${name}"]`).closest('.rating-section');
                if (section) {
                    section.style.borderColor = 'var(--color-danger)';
                    setTimeout(() => {
                        section.style.borderColor = '';
                    }, 2000);
                }
            }
        });

        if (!allValid) {
            Toast.error(i18n.t('error'), 'กรุณาให้คะแนนทุกหัวข้อก่อนส่ง');
            return;
        }

        // Collect form data
        const formData = {
            ratingOverall: parseInt(form.ratingOverall.value),
            ratingStaff: parseInt(form.ratingStaff.value),
            ratingFacility: parseInt(form.ratingFacility.value),
            ratingTime: parseInt(form.ratingTime.value),
            ratingProcess: parseInt(form.ratingProcess.value),
            comment: commentTextarea.value.trim(),
            submittedAt: new Date().toISOString()
        };

        // Show loading
        const submitBtn = form.querySelector('button[type="submit"]');
        submitBtn.disabled = true;
        submitBtn.innerHTML = `<span class="spinner" style="width: 20px; height: 20px; border-width: 2px;"></span> ${i18n.t('loading')}`;

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));

        // Save to localStorage (for demo)
        const surveys = Utils.storage.get('moph_surveys') || [];
        surveys.push(formData);
        Utils.storage.set('moph_surveys', surveys);

        // Show thank you
        form.hidden = true;
        thankYou.hidden = false;
        thankYou.scrollIntoView({ behavior: 'smooth', block: 'center' });

        Toast.success(i18n.t('survey_thanks'));
    }
}