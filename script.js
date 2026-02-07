document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('accountForm');
    const modal = document.getElementById('successModal');
    const closeModalBtn = document.getElementById('closeModal');

    // Wizard State
    let currentStep = 1;
    const totalSteps = 4;

    // Expose functions to global scope for HTML onclick attributes
    window.nextStep = function (step) {
        if (validateStep(step)) {
            // Update UI to next step
            document.getElementById(`step${step}`).classList.remove('active');
            document.getElementById(`step${step + 1}`).classList.add('active');

            currentStep++;
            updateProgress();
            window.scrollTo(0, 0); // Scroll to top
        }
    };

    window.prevStep = function (step) {
        document.getElementById(`step${step}`).classList.remove('active');
        document.getElementById(`step${step - 1}`).classList.add('active');

        currentStep--;
        updateProgress();
        window.scrollTo(0, 0);
    };

    function validateStep(step) {
        const stepElement = document.getElementById(`step${step}`);
        const inputs = stepElement.querySelectorAll('input, select');
        let isValid = true;
        let firstInvalid = null;

        inputs.forEach(input => {
            if (!input.checkValidity()) {
                isValid = false;
                // Add shake animation
                const group = input.closest('.floating-label-group') || input.parentElement;
                group.classList.add('shake');
                setTimeout(() => group.classList.remove('shake'), 500);

                if (!firstInvalid) firstInvalid = input;
            }
        });

        if (!isValid && firstInvalid) {
            firstInvalid.focus();
            // Optional: Show a toast or message
        }

        return isValid;
    }

    function updateProgress() {
        // Update Circles
        document.querySelectorAll('.step-circle').forEach(circle => {
            const stepNum = parseInt(circle.getAttribute('data-step'));
            if (stepNum < currentStep) {
                circle.classList.add('completed');
                circle.classList.remove('active');
                circle.innerHTML = '<i class="fa-solid fa-check"></i>';
            } else if (stepNum === currentStep) {
                circle.classList.add('active');
                circle.classList.remove('completed');
                circle.innerText = stepNum; // Reset number just in case
            } else {
                circle.classList.remove('active', 'completed');
                circle.innerText = stepNum;
            }
        });

        // Update Bar
        const progressPercent = ((currentStep - 1) / (totalSteps - 1)) * 100;
        document.getElementById('progressBar').style.width = `${progressPercent}%`;
    }

    // File upload visual feedback
    const fileInputs = ['crFile', 'vatFile'];
    fileInputs.forEach(inputId => {
        const input = document.getElementById(inputId);
        const infoDiv = document.getElementById(inputId + 'Info');

        input.addEventListener('change', function () {
            if (this.files && this.files[0]) {
                infoDiv.textContent = `تم اختيار: ${this.files[0].name}`;
                infoDiv.style.color = 'var(--success-color)';
            } else {
                infoDiv.textContent = 'لم يتم اختيار ملف';
                infoDiv.style.color = 'var(--primary-color)';
            }
        });
    });

    // Form Submission
    form.addEventListener('submit', function (e) {
        // Only prevent default if validation fails
        if (!validateStep(4)) {
            e.preventDefault();
        } else {
            // Validation passed, allow standard submission
            // This will redirect to Formsubmit.co where you can see the Activation/Captcha screen
            const submitBtn = form.querySelector('.btn-submit');
            submitBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> جاري الإرسال...';
            // No disabled=true here, otherwise submit might not carry data
        }
    });

    // Modal logic
    function showModal() {
        modal.style.display = 'flex';
    }

    closeModalBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.style.display = 'none';
        }
    });

    function resetFileInfos() {
        fileInputs.forEach(inputId => {
            const infoDiv = document.getElementById(inputId + 'Info');
            infoDiv.textContent = 'لم يتم اختيار ملف';
            infoDiv.style.color = 'var(--primary-color)';
        });
    }
});
