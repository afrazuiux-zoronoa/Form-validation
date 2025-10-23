let email = document.querySelector('#email');
let password = document.querySelector('#password');
let form = document.querySelector('#loginForm');

form.addEventListener('submit', function (eo) {
    eo.preventDefault();

    let emailError = document.querySelector('.emailError');
    let passwordError = document.querySelector('.passwordError');

    document.querySelectorAll('.error').forEach(e => e.style.display = 'none');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (!emailRegex.test(email.value)) {
        emailError.style.display = 'initial';
        emailError.textContent = 'Enter a valid email';
    }

    if (!passwordRegex.test(password.value)) {
        passwordError.style.display = 'initial';
        passwordError.textContent = 'Password is incorrect';
    }

    if (email.value.trim() === '') {
        emailError.style.display = 'initial';
        emailError.textContent = 'This filed is empty';
    }
    if (password.value.trim() === '') {
        passwordError.style.display = 'initial';
        passwordError.textContent = 'This filed is empty';
    }

    if (emailRegex.test(email.value) && passwordRegex.test(password.value)) {
        document.querySelector('h5').style.display = 'block';
    }
})  