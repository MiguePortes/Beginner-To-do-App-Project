const correo = document.getElementById('correoL');
const contrasenia = document.getElementById('contraseniaL');
const btnLogin = document.getElementById('Login');

btnLogin.addEventListener('click', ()=>{
    const correoL = correo.value.trim();
    const contraseniaL = contrasenia.value.trim();

    //evaluamos los valores del localStorage
    const Usuario = JSON.parse(localStorage.getItem('newUser'));
    console.log(Usuario);
    if(correoL === Usuario.email && contraseniaL === Usuario.password){
        alert('Bienvenid@' + Usuario.name);
        window.location.href = '/pages/welcome.html'
    }

});