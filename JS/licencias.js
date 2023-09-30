function basicLincese() {
    Swal.fire({
        icon: 'question',
        iconColor: 'Orange',
        title: 'Confirmar Compra',
        text: '¿Estás seguro de comprar la licencia "Básica"?',
        showCancelButton: true,
        confirmButtonText: 'Sí, Comprar',
        cancelButtonText: 'Cancelar',
        cancelButtonColor: '#e48500d9'
    }).then((result) => {
        if (result.isConfirmed) {

            let timerInterval
            Swal.fire({
                title: '¡Procesando la compra!',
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
                                title: '¡Licencia comprada con éxito!',
                                confirmButtonColor: '#593e67',
                                text: `Muchas gracias por confiar en DeliVal.`
                    });
                }
            })
        }
    })

}

function premiumLicense() {
    Swal.fire({
        icon: 'question',
        iconColor: 'Orange',
        title: 'Confirmar Compra',
        text: '¿Estás seguro de comprar la licencia "Premium"?',
        showCancelButton: true,
        confirmButtonText: 'Sí, Comprar',
        cancelButtonText: 'Cancelar',
        cancelButtonColor: '#e48500d9'
    }).then((result) => {
        if(result.isConfirmed)
        {
            let timerInterval
            Swal.fire({
                title: '¡Procesando la compra!',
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
                                title: '¡Licencia comprada con éxito!',
                                confirmButtonColor: '#593e67',
                                text: `Muchas gracias por confiar en DeliVal.`
                    });
                }
        })
        }
    })
}

function masterLicense() {
    Swal.fire({
        icon: 'question',
        iconColor: 'Orange',
        title: 'Confirmar Compra',
        text: '¿Estás seguro de comprar la licencia "Master"?',
        showCancelButton: true,
        confirmButtonText: 'Sí, Comprar',
        cancelButtonText: 'Cancelar',
        cancelButtonColor: '#e48500d9'
    }).then((result) => {
        if (result.isConfirmed) {
            let timerInterval
            Swal.fire({
                title: '¡Procesando la compra!',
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
                                title: '¡Licencia comprada con éxito!',
                                confirmButtonColor: '#593e67',
                                text: `Muchas gracias por confiar en DeliVal.`
                    });
                }
            })
        }
    })

}
