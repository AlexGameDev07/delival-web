function basicLincese() {
    Swal.fire({
        icon: 'question',
        iconColor: 'Orange',
        title: 'Confirma purchase',
        text: 'Are you sure about purchasing the "Basic" license?',
        showCancelButton: true,
        confirmButtonText: 'Yes',
        cancelButtonText: 'Cancel',
        cancelButtonColor: '#e48500d9'
    }).then((result) => {
        if (result.isConfirmed) {

            let timerInterval
            Swal.fire({
                title: '¡Processing the purchase!',
                text: 'Please wait...',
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
                                title: 'License purchased successfully!',
                                confirmButtonColor: '#593e67',
                                text: `Thank you for trusting DeliVal.`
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
        title: 'Confirma purchase',
        text: 'Are you sure about purchasing the "Premium" license?',
        showCancelButton: true,
        confirmButtonText: 'Yes',
        cancelButtonText: 'Cancel',
        cancelButtonColor: '#e48500d9'
    }).then((result) => {
        if (result.isConfirmed) {

            let timerInterval
            Swal.fire({
                title: '¡Processing the purchase!',
                text: 'Please wait...',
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
                                title: 'License purchased successfully!',
                                confirmButtonColor: '#593e67',
                                text: `Thank you for trusting DeliVal.`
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
        title: 'Confirma purchase',
        text: 'Are you sure about purchasing the "Master" license?',
        showCancelButton: true,
        confirmButtonText: 'Yes',
        cancelButtonText: 'Cancel',
        cancelButtonColor: '#e48500d9'
    }).then((result) => {
        if (result.isConfirmed) {

            let timerInterval
            Swal.fire({
                title: '¡Processing the purchase!',
                text: 'Please wait...',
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
                                title: 'License purchased successfully!',
                                confirmButtonColor: '#593e67',
                                text: `Thank you for trusting DeliVal.`
                    });
                }
            })
        }
    })

}
