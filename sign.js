const form=document.getElementById('form')
const username_input=document.getElementById('username-input')
const password_input=document.getElementById('password-input')
const repeat_input=document.getElementById('repeat-password-input')
const error_mess = document.getElementById('error-mess')


form.addEventListener('submit', (e) => {
    e.preventDefault(); 
    let errors = [];

    if (repeat_input !== null) {
        errors = getSignupFormErrors(username_input.value, password_input.value, repeat_input.value);

        if (errors.length === 0) {
            localStorage.setItem('user', JSON.stringify({
                username: username_input.value.trim(),
                password: password_input.value.trim()
            }));

            alert('Signup successful! You can now log in.');
            return;
        }

    } else {
        errors = getLoginFormErrors(username_input.value.trim(), password_input.value.trim());

        if (errors.length === 0) {
            window.location.href = 'mainpage.html';
            return; 
        }
    }

    if (errors.length > 0) {
        error_mess.innerText = errors.join('. ') + '.';
    }
});

function getSignupFormErrors(username ,password, repeatPassword){
    let errors=[]

    if(username === ''|| username == null){
        errors.push('username is required')
        username_input.parentElement.classList.add('incorrect')
    }
    if(password === ''|| password == null){
        errors.push('password is required')
        password_input.parentElement.classList.add('incorrect')
    }
    if(password.length < 8){
        errors.push('password must have atleast 8 charactars')
        password_input.parentElement.classList.add('incorrect')
    }
    if(password !== repeatPassword){
        errors.push('Password does not match Repeated password')
        password_input.parentElement.classList.add('incorrect')
        repeat_input.parentElement.classList.add('incorrect')
    }


    return errors;
}

function getLoginFormErrors(username, password){
    let errors=[]

    if(username === ''|| username == null){
        errors.push('username is required')
        username_input.parentElement.classList.add('incorrect')
    }
    if(password === ''|| password == null){
        errors.push('password is required')
        password_input.parentElement.classList.add('incorrect')
    }
    if (errors.length === 0) {
        const storedUser = JSON.parse(localStorage.getItem('user'));

        if (!storedUser) {
            errors.push('No user found. Please sign up first.');
        } else if (username !== storedUser.username || password !== storedUser.password) {
            errors.push('Wrong username or password');
            username_input.parentElement.classList.add('incorrect');
            password_input.parentElement.classList.add('incorrect');
        }
    }


    return errors;
}

const AllInputs = [username_input,password_input,repeat_input]

AllInputs.forEach(input => {
    input.addEventListener('input', () => {
    if(input.parentElement.classList.contains('incorrect')){
        input.parentElement.classList.remove('incorrect')
        error_mess.innerText = '' 
    }
    })
})