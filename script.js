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

// const allUsers  = JSON.parse(localStorage.getItem('myUsers')) || []
const allUsers = JSON.parse(localStorage.getItem('myUsers')) || []

function createAcc () {
    const firstNa = document.getElementById('firstName').value
    const lastNa = document.getElementById('lastName').value
    const emailAdd = document.getElementById('email').value
    const matricNum = document.getElementById('matric').value
    const passWord = document.getElementById('password').value
    const confirmPass = document.getElementById('confirmPassword').value
    const agreeBtn = document.getElementById('agree').value

    const userObj = {firstNa, lastNa, emailAdd, matricNum, passWord, confirmPass,}
    allUsers.push(userObj)
    localStorage.myUsers =JSON.stringify(allUsers)

    if (firstNa === "" || lastNa ==="" || emailAdd === "" || matricNum === "" || passWord === "" || confirmPass === "" ) {
        errorMeg.innerHTML = `<p>fill the empty space</p>`
        setTimeout(() => {
            errorMeg.style.display = 'none'
        }, 4500);
        // alert('fill the missing space')
    } else if (passWord != confirmPass ){
         errorMeg.innerHTML = `<p>password not match</p>`
        setTimeout(() => {
             errorMeg.style.display = 'none'
        }, 4500);
        
    }else{
        window.location.href = 'index.html'
    }

}


function signIn () {
    const emailInput = document.getElementById('emailLog').value
    // const matricInput = document.getElementById('matric').value
    const passwordsInput = document.getElementById('passwordLog').value

    if (emailInput === "" || passwordsInput === "" ){
        errorMeg.innerHTML = `<p>fill the empty space</p>`
        setTimeout (() =>{
            errorMeg.style.display = 'none'
        }, 4500);
    } else if(allUsers.find(info => info.emailAdd === emailInput || info.matricNum === emailInput && info.passWord === passwordsInput)){
        alert('successful')
        window.location.href = 'grade.html'
    }else{
        alert('invalid input')
    }
}



// const allUsers  = JSON.parse(localStorage.getItem('myUsers')) || []
// const userObj = {signupEmail,signupPassword,signupConfirm,signupFirst, signupLast, signupPhone}
//         allUsers.push(userObj)
//         localStorage.myUsers = JSON.stringify(allUsers)
//         console.log(allUsers);
  


// else if (allUsers.find(data=>data.signupEmail === loginEmail && data.signupPassword === loginPass) ) {
//             alert('successful')
//         //   window.location.href = 'index.html'
//         }else{
//             alert('invalid input')
//         }









function gradingSystem (){

    const student = document.getElementById('studentId').value
     const studentIdent = Number(document.getElementById('cgpaScore').value);
    const result = document.getElementById('resultGrade')


    if(student === "" ){
        // errorMeg.innerHTML = `<p>enter student ID</p>`
        // setTimeout(() => {
        //     errorMeg.style.display = 'none'
        // }, 4500); 
        //  errorMeg.innerHTML = `<p>fill the empty space</p>`
        // setTimeout (() =>{
        //     errorMeg.style.display = 'none'
        // }, 4500);
        alert('invalid')
    } else if (studentIdent === "") {
        alert('invalid student ID')

    }
        
        
        if (allUsers.find (id => id.matricNum === student)){
        //     errorMeg.innerHTML = `<p>invalid student ID</p>`
        //     setTimeout (() => {
            //         errorMeg.style.display = 'none'
            //     }, 4500);
            alert('CHECK')
        } else if (studentIdent >= 4.50 && studentIdent <= 5.00){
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
        
        
        else{
        }
    }
    








// const vacationCity = 'Olumo Rock'
// if(vacationCity == 'ibadan') {
//     console.log('I will not go');
// } else if(vacationCity == 'Olumo Rock') {
//     console.log('I will go and spend 7 days');
// }
