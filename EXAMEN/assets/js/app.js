const form = document.getElementById("crud-form");   
const nombreInput = document.getElementById("name");  // nombre
const edadInput = document.getElementById("edad");  // edad
const cursoInput = document.getElementById("curso");  // curso
const emailInput = document.getElementById("email");  // email
const promedioInput = document.getElementById("promedio");  // promedio
const seccionInput = document.getElementById("seccion");  // seccion
const tablaAutos = document.getElementById("alumnos-list");   // Tabla de registros
const btnCancelar = document.getElementById("cancel");     // boton de cancelar

let idEditando = null;

// event para crear y actualizar 
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const nombre =  nombreInput.value;
    const edad = edadInput.value;
    const curso = cursoInput.value;
    const email = emailInput.value;

    if(idEditando){
        await db.collection('alumno2').doc(idEditando).update({nombre, edad, curso, email});
        idEditando = null;
        form.querySelector('button[type="submit"]').textContent = 'Guardar';
        btnCancelar.style.display = 'none';
    } else{
        await db.collection('alumno2').add({nombre, edad, curso, email});
    }
    form.reset();
});

// funcion para mostrar los datos en la tabla
function mostrarDatos(){
    db.collection('alumno2').onSnapshot((snapshot) => {
        tablaAutos.innerHTML = '';
        snapshot.forEach(doc => {
            const data = doc.data();
            const tr = document.createElement('tr');
            tr.innerHTML = `
            <td>${data.nombre}</td>
            <td>${data.edad}</td>
            <td>${data.email}</td>
            <td>${data.curso}</td>
            <td>
             <button style="background-color: blue;" onclick="editarUsuario('${doc.id}', '${data.name}', '${data.curso}', '${data.seccion}', '${data.promedio}')"><i class="fa-solid fa-edit"></i> Editar</button>
             <button onclick="eliminarUsuario('${doc.id}')"><i class="fa-solid fa-trash"></i> Eliminar</button>
            </td>
            `;
            tablaAutos.appendChild(tr);  
        });
    });
}

//llamado funcion para mostrar
mostrarDatos();

// Editar usuario
window.editarUsuario = (id, nombre, curso, color, anio) => {
    idEditando = id;
    nombreInput.value = nombre;
    edadInput.value = edad;
    cursoInput.value = curso;
    emailInput.value = email;
    form.querySelector('button[type="submit"]').textContent = 'Actualizar';
    btnCancelar.style.display = 'inline';
};

btnCancelar.addEventListener('click', () => {
    idEditando = null;
    form.reset();
    form.querySelector('button[type="sumit"]').textContent = 'Guardar';
    btnCancelar.style.display = 'none';
});


// Eliminar usuario
window.eliminarUsuario = async (id) => {
    if(confirm('¿Seguro que deseas eliminar este usuario?')){
        await db.collection('alumno2').doc(id).delete();
    }
};