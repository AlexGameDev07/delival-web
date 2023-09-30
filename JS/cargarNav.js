document.addEventListener('DOMContentLoaded', function()
{
   const contenedorMenu = document.getElementById('nav');
   const MenuHTML = GenerarNavIndex();

   contenedorMenu.innerHTML = MenuHTML;
});