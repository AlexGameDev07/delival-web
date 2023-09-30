function descargar()
{
    let timerInterval
                Swal.fire({
                    title: '¡Descargando!',
                    text: 'Porfavor espere...',
                    timer: 3000,
                    timerProgressBar: true,
                    timerProgressBar: 'Orange',
                    didOpen: () => {
                        Swal.showLoading()
                        const b = Swal.getHtmlContainer().querySelector('b')
                        timerInterval = setInterval(() => {
                            b.textContent = Swal.getTimerLeft()
                        }, 1000) 
                    },
                    willClose: () => {
                        clearInterval(timerInterval)
                    }
                }).then((result) => {
    
                    if (result.dismiss === Swal.DismissReason.timer) {
                        Swal.fire({
                            icon: 'success',
                                    iconColor: 'orange',
                                    title: '¡Se ha completado la descarga!',
                                    confirmButtonColor: '#593e67'
                        });
                    }
                })
}

function descargarDelival()
{
    let timerInterval
                Swal.fire({
                    title: '¡Descargando!',
                    text: 'Porfavor espere...',
                    timer: 6000,
                    timerProgressBar: true,
                    timerProgressBar: 'Orange',
                    didOpen: () => {
                        Swal.showLoading()
                        const b = Swal.getHtmlContainer().querySelector('b')
                        timerInterval = setInterval(() => {
                            b.textContent = Swal.getTimerLeft()
                        }, 1000) 
                    },
                    willClose: () => {
                        clearInterval(timerInterval)
                    }
                }).then((result) => {
    
                    if (result.dismiss === Swal.DismissReason.timer) {
                        Swal.fire({
                            icon: 'success',
                                    iconColor: 'orange',
                                    title: '¡Se ha completado la descarga!',
                                    confirmButtonColor: '#593e67'
                        });
                    }
                })
}