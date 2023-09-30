document.addEventListener('DOMContentLoaded', function()
{
    const FooterContainer = document.getElementById('footer');
   const FooterHTML = GenerarFooter();

   FooterContainer.innerHTML = FooterHTML;
})