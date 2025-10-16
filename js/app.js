const input = document.getElementById('new-task');
const addBtn = document.getElementById('add-btn');
const list = document.getElementById('task-list');


let tareas = localStorage.getItem('tareas');
if (tareas) {
    tareas.split('|').forEach(texto => {
        if (texto.trim() !== "") agregarTarea(texto);
    });
}


addBtn.addEventListener('click', () => {
    if (input.value.trim() !== "") {
        agregarTarea(input.value);
        guardarTareas();
        input.value = "";
    }
});


input.addEventListener('keypress', e => {
    if (e.key === 'Enter') addBtn.click();
});

function agregarTarea(texto) {
    const li = document.createElement('li');
    li.textContent = texto;

    li.addEventListener('click', () => {
        li.classList.toggle('completed');
        guardarTareas();
    });

    list.appendChild(li);
}


function guardarTareas() {
    let tareasGuardadas = [];
    document.querySelectorAll('#task-list li').forEach(li => {
        tareasGuardadas.push(li.textContent);
    });
    localStorage.setItem('tareas', tareasGuardadas.join('|'));
}
