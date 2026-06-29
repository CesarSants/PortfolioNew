document.addEventListener('DOMContentLoaded', () => {
    
    const form = document.getElementById('contact-form');
    const nameInput = document.getElementById('form-name');
    const emailInput = document.getElementById('form-email');
    const messageInput = document.getElementById('form-message');

    const nameError = document.getElementById('name-error-msg');
    const emailError = document.getElementById('email-error-msg');
    const messageError = document.getElementById('message-error-msg');

    const successModal = document.getElementById('success-modal');
    const successOverlay = document.getElementById('success-overlay');
    const successCloseBtn = document.getElementById('success-close-btn');
    const successUserNameSpan = document.getElementById('success-user-name');

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    function validateName() {
        const value = nameInput.value.trim();
        
        if (value === '') {
            showError(nameInput, nameError, 'O nome completo é obrigatório.');
            return false;
        } else if (value.length < 3) {
            showError(nameInput, nameError, 'O nome deve conter pelo menos 3 caracteres.');
            return false;
        } else {
            showSuccess(nameInput, nameError);
            return true;
        }
    }

    function validateEmail() {
        const value = emailInput.value.trim();
        
        if (value === '') {
            showError(emailInput, emailError, 'O e-mail é obrigatório.');
            return false;
        } else if (!emailRegex.test(value)) {
            showError(emailInput, emailError, 'Insira um e-mail válido (exemplo: usuario@dominio.com).');
            return false;
        } else {
            showSuccess(emailInput, emailError);
            return true;
        }
    }

    function validateMessage() {
        const value = messageInput.value.trim();
        
        if (value === '') {
            showError(messageInput, messageError, 'A mensagem é obrigatória.');
            return false;
        } else if (value.length < 10) {
            showError(messageInput, messageError, 'A mensagem deve conter pelo menos 10 caracteres.');
            return false;
        } else {
            showSuccess(messageInput, messageError);
            return true;
        }
    }

    function showError(inputElement, errorElement, message) {
        inputElement.classList.add('invalid');
        inputElement.classList.remove('valid');
        errorElement.textContent = message;
        errorElement.classList.add('active');
    }

    function showSuccess(inputElement, errorElement) {
        inputElement.classList.add('valid');
        inputElement.classList.remove('invalid');
        errorElement.textContent = '';
        errorElement.classList.remove('active');
    }

    function resetFormFeedback() {
        const inputs = [nameInput, emailInput, messageInput];
        const errors = [nameError, emailError, messageError];
        
        inputs.forEach(input => {
            input.classList.remove('valid', 'invalid');
        });
        
        errors.forEach(error => {
            error.textContent = '';
            error.classList.remove('active');
        });
    }

    nameInput.addEventListener('blur', validateName);
    nameInput.addEventListener('input', () => { if (nameInput.classList.contains('invalid')) validateName(); });

    emailInput.addEventListener('blur', validateEmail);
    emailInput.addEventListener('input', () => { if (emailInput.classList.contains('invalid')) validateEmail(); });

    messageInput.addEventListener('blur', validateMessage);
    messageInput.addEventListener('input', () => { if (messageInput.classList.contains('invalid')) validateMessage(); });

    function openSuccessModal(userName) {
        const firstName = userName.split(' ')[0];
        successUserNameSpan.textContent = firstName;

        successModal.style.display = 'flex';
        setTimeout(() => {
            successModal.classList.add('active');
        }, 10);
        
        document.body.style.overflow = 'hidden';
    }

    function closeSuccessModal() {
        successModal.classList.remove('active');
        setTimeout(() => {
            successModal.style.display = 'none';
        }, 300);
        
        document.body.style.overflow = '';
    }

    successCloseBtn.addEventListener('click', closeSuccessModal);
    successOverlay.addEventListener('click', closeSuccessModal);

    document.addEventListener('keydown', (e) => {
        if (successModal.classList.contains('active') && e.key === 'Escape') {
            closeSuccessModal();
        }
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isMsgValid = validateMessage();

        if (isNameValid && isEmailValid && isMsgValid) {
            const userNameValue = nameInput.value;
            
            openSuccessModal(userNameValue);
            
            form.reset();
            
            resetFormFeedback();
        } else {
            if (!isNameValid) {
                nameInput.focus();
            } else if (!isEmailValid) {
                emailInput.focus();
            } else if (!isMsgValid) {
                messageInput.focus();
            }
        }
    });
});
