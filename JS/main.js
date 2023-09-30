window.addEventListener('load', function () {
  const eventoAmouseOver = document.getElementById("changeLan");
  eventoAmouseOver.addEventListener('mouseover', function () {
      document.getElementById('btnLan').classList.toggle('fa-bounce');
  })
  eventoAmouseOver.addEventListener('mouseout', function () {
      document.getElementById('btnLan').classList.remove('fa-bounce');
  })
})


  // if (!sessionStorage.getItem('showedAlert')) {
  //   window.onload = function () {
  //     const Toast = Swal.mixin({
  //       toast: true,
  //       position: 'top-end',
  //       showConfirmButton: false,
  //       timer: 4100,
  //       timerProgressBar: true
  //     })

  //     Toast.fire({
  //       icon: 'success',
  //       iconColor: '#ff9800',
  //       title: 'Se cambio el idioma'
  //     });
  //     sessionStorage.setItem('showedAlert', 'true');
  //   }
  // }

  sessionStorage.clear();
/*
--- Error Alert ---
Swal.fire({
    icon: 'error',
    iconColor: 'Orange',
    confirmButtonColor: '#593e67',
    title: 'Upss...',
    text: 'Complete los campos',
  });
*/ 