function GenerarNavIndex()
{
    const MenuIndex = `<nav class="navbar navbar-expand-lg sticky-top text-center">
    <div class="container">
        <a class="navbar-brand" href="Index.html">
            <img src="IMG/DeliVal_LogoLetras.png" width="140px">
        </a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav"
            aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse justify-content-end" id="navbarNav">
            <ul class="navbar-nav">
                <li class="nav-item">
                    <a class="nav-link text-light" href="Index.html">INICIO</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link text-light" href="PAGES/how-to-use.html">¿CÓMO USAR?</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link text-light" href="PAGES/contact-us.html">CONTÁCTANOS</a>
                </li>
                <li class="nav-item">
                    <a class="nav-link text-light" href="PAGES/about-us.html">SOBRE NOSOTROS</a>
                </li>
            </ul> 
            <!-- CHANGE LANGUAGE -->
            <a href="#" style="text-decoration: none; color: white; cursor: default;" id="changeLan">
                <i class="fa-solid fa-language fa-2xl ms-lg-3 mt-3 mb-4"  id="btnLan"></i></a>
        </div>
    </div>
</nav>`;

return MenuIndex;
}