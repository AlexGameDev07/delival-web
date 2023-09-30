// Send email to our inbox

(function () {
    emailjs.init("tZIxrZQmg3Y0Te_Pn");
})();

const form = document.getElementById('form')
const enviarBtn = document.getElementById('Enviarbtn')

form.addEventListener('submit',function(event){
    event.preventDefault(); 

    const nombreInput = document.getElementById('name');
    const nombreUser = nombreInput.value;
    const mensaje = document.getElementById("msg");
    const mensajeValor = mensaje.value;
    const correo = document.getElementById("email");
    const correoUser = correo.value;

        Swal.fire({
            icon: 'success',
                    iconColor: 'orange',
                    title: '¡Formulario Enviado!',
                    confirmButtonColor: '#593e67',
                    text: `Gracias por tus comentarios ${nombreUser}, Tu mensaje se ha sido enviado
                        correctamente.`
        });
        form.reset();

})

enviarBtn.addEventListener('click', function sendEmail()
{
    var params = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        msg: document.getElementById('msg').value
    }
      
        const serviceID = 'service_gv4f2tc';
        const templateID = 'template_68ve2ez';
        
        emailjs.send(serviceID, templateID, params).then(function (res) { })
            .catch((err) => console.log(err)); 
})