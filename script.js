// // Password visibility toggle
// const togglePassword = document.getElementById('togglePassword');
// const passwordInput = document.getElementById('password');

// togglePassword.addEventListener('click', function() {
//     const type = passwordInput.type === 'password' ? 'text' : 'password';
//     passwordInput.type = type;
//     this.textContent = type === 'password' ? '👁️' : '🙈';
// });

// // Form submission
// const loginForm = document.getElementById('loginForm');
// loginForm.addEventListener('submit', function(e) {
//     e.preventDefault();
//     const submitBtn = this.querySelector('.sign-in-btn');
    
//     // Add loading state
//     submitBtn.classList.add('loading');
//     submitBtn.textContent = 'Signing In';
//     submitBtn.disabled = true;

//     // Simulate API call
//     setTimeout(() => {
//         submitBtn.classList.remove('loading');
//         submitBtn.textContent = 'Sign In';
//         submitBtn.disabled = false;
//         alert('Login successful! (Demo mode)');
//         // In production, this would redirect or handle the response
//     }, 2000);
// });

// // OAuth handlers
// function handleOAuth(provider) {
//     console.log(`Redirecting to ${provider} OAuth flow...`);
//     alert(`${provider.charAt(0).toUpperCase() + provider.slice(1)} OAuth integration would be configured here.`);
// }

// // Smooth animations on interaction
// const inputs = document.querySelectorAll('input');
// inputs.forEach(input => {
//     input.addEventListener('focus', function() {
//         this.parentElement.style.transform = 'scale(1.01)';
//     });
//     input.addEventListener('blur', function() {
//         this.parentElement.style.transform = 'scale(1)';
//     });
// });

function gradingSystem (){
    let studentIdent = Number(document.getElementById('cgpaScore').value);
    let result = document.getElementById('resultGrade')

    if (studentIdent >= 4.50 && studentIdent <= 5.00){
        result.innerHTML = 'First Class Honour'
    } else if (studentIdent >= 3.59 && studentIdent <= 4.49){
        result.innerHTML = 'Second Class Honour (Upper Division)'
    } else if (studentIdent >= 2.40 && studentIdent <= 3.49){
        result.innerHTML = 'Second Class Honour (Lower Division)'
    } else if (studentIdent >= 1.50 && studentIdent <= 2.39){
        result.innerHTML = 'Third Class Honour'
    } else if (studentIdent >= 1.00 && studentIdent <= 1.49){
        result.innerHTML = 'Pass'
    } else if (studentIdent >= 0.00 && studentIdent <= 0.99){
        result.innerHTML = 'Fail'
    }



}






// const vacationCity = 'Olumo Rock'
// if(vacationCity == 'ibadan') {
//     console.log('I will not go');
// } else if(vacationCity == 'Olumo Rock') {
//     console.log('I will go and spend 7 days');
// }
