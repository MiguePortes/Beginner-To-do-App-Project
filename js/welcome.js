const addName = document.getElementById('addInput');
const description = document.getElementById('descriptionInput');
const btnbutton = document.getElementById('btnAdd');

//agregamos un evento al boton
btnbutton.addEventListener('click', ()=>{
    const addName = addInput.value.trim();
    const description = descriptionInput.value.trim();

    //hacemos validacion de los dos inputs
    if(addName.length === 0 || description.length === 0){
        alert('Hay campos vacios');
        return;
    }


    //recibimos las tareas en un objeto
    const Task ={
        id: 1,
        addName,
        description
    }

    //guardamos en localStorage
    localStorage.setItem('Task', JSON.stringify(Task));
    alert('Tarea Agregada con Exito!!');
    addInput.value = '';
    descriptionInput.value = '';
});


function mostrarTareas(){
    const showTask = JSON.parse(localStorage.getItem('Task'));
    //mostrar en una tabla
    
}