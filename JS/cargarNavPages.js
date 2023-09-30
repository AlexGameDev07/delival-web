document.addEventListener('DOMContentLoaded', function()
{
   const contenedorMenu = document.getElementById('nav');
   const MenuHTML = GenerarNavPages();

   contenedorMenu.innerHTML = MenuHTML;

   
});