const name = document.getElementById("nameInput");
const email = document.getElementById("emailInput");
const password = document.getElementById("passwordInput");
const conPassword = document.getElementById("confirmPassword");
const btnSave = document.getElementById("savebtn");

// const dataBase = [];

btnSave.addEventListener('click', ()=>{
    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const password = passwordInput.value.trim();
    const conPassword = confirmPassword.value.trim();

    if(!name || !email || !password || !conPassword){
        alert('Campos Vacios');
        return;
    }
    if (password !== conPassword){
        alert('Password Wrong');
        return;
    }

    const newUser = {
        name,
        email,
        password,
        conPassword
    }
    
    // dataBase.push(newUser);
    
    localStorage.setItem('newUser', JSON.stringify(newUser));
    
    nameInput.value = '';
    emailInput.value = '';
    passwordInput.value = '';
    confirmPassword.value = '';

    alert('All Correct!!!');

});


