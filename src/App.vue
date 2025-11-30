<template>
  <div class="app-container">
    <header class="navbar">
      <div class="brand">
        <span class="metal-text">METAL FEST</span>
        <span class="year-text">2026</span>
      </div>

      <nav class="nav-links">
        <RouterLink to="/">Início</RouterLink>
        <RouterLink to="/programacao">Programação</RouterLink>
        <RouterLink to="/agenda">Minha Agenda</RouterLink>
        <RouterLink to="/sobre">Sobre</RouterLink>
      </nav>
    </header>

    <main>
      <RouterView />
    </main>

    <footer class="footer">

      <div class="footer-content">

        <div class="footer-col brand-col">
          <h3 class="footer-brand">Metal Fest</h3>
          <p class="footer-desc">
            O maior festival de rock e metal da América Latina. Três dias de música intensa, workshops exclusivos e uma
            comunidade apaixonada.
          </p>

          <div class="social-icons">
            <a href="#" aria-label="Facebook">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
              </svg>
            </a>
            <a href="#" aria-label="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
              </svg>
            </a>
            <a href="#" aria-label="Twitter">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path
                  d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z">
                </path>
              </svg>
            </a>
            <a href="#" aria-label="Youtube">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path
                  d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z">
                </path>
                <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
              </svg>
            </a>
          </div>
        </div>

        <div class="footer-col links-col">
          <h4>Links Rápidos</h4>
          <ul>
            <li><a href="#">Ingressos</a></li>
            <li><a href="#">Lineup</a></li>
            <li><a href="#">FAQ</a></li>
            <li><a href="#">Hospedagem</a></li>
            <li><a href="#">Parceiros</a></li>
          </ul>
        </div>

        <div class="footer-col contact-col">
          <h4>Contato</h4>
          <p>Allianz Parque<br>São Paulo, SP<br>Brasil</p>
          <a href="mailto:contato@metalfest.com.br" class="email-link">contato@metalfest.com.br</a>
        </div>

      </div>

      <div class="footer-divider"></div>

      <div class="footer-bottom">
        <div class="copy-text">
          © 2025 Metal Fest. Todos os direitos reservados.
        </div>
        <div class="legal-links">
          <a href="#">Política de Privacidade</a>
          <a href="#">Termos de Uso</a>
        </div>
      </div>
    </footer>
  </div>
</template>

<style>
/* --- GLOBAIS --- */
:root {
  --primary-red: #ff0000;
  --bg-black: #050505;
}

body {
  margin: 0;
  padding: 0;
  background-color: var(--bg-black);
  color: white;
  font-family: 'Helvetica Neue', Arial, sans-serif;
  overflow-x: hidden;
  /* Evita rolagem lateral */
}

a {
  text-decoration: none;
  color: inherit;
  transition: 0.3s;
}

/* O container principal deve ocupar tudo */
.app-container {
  width: 100%;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}

/* O conteúdo não pode ter margens fixas na home */
.content {
  flex: 1;
  width: 100%;
}

/* --- NAVBAR FIXA NO TOPO --- */
.navbar {
  position: absolute;
  /* Essencial para ficar SOBRE a imagem */
  top: 0;
  left: 0;
  width: 100%;
  padding: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 1000;
  /* Z-index alto para ficar acima de tudo */
  box-sizing: border-box;
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0.8), transparent);
  /* Leve sombra para ler o menu */
}

/* Logo */
.brand {
  display: flex;
  flex-direction: column;
  line-height: 1;
}

.metal-text {
  font-family: 'Oswald', sans-serif;
  color: var(--primary-red);
  font-weight: 700;
  font-size: 1.5rem;
  text-transform: uppercase;
}

.year-text {
  font-family: 'Oswald', sans-serif;
  color: white;
  font-size: 1.2rem;
}

/* Links */
.nav-links {
  display: flex;
  gap: 15px;
  align-items: center;
}

.nav-links a {
  font-family: 'Oswald', sans-serif;
  font-size: 0.9rem;
  text-transform: uppercase;
  color: #ddd;
  font-weight: 500;
  white-space: nowrap;
}

.nav-links a:hover,
.nav-links a.router-link-active {
  color: var(--primary-red);
}

/* Footer */
.footer {
  border-top: 1px solid #222;
  padding: 20px;
  text-align: center;
  background: #000;
  position: relative;
  z-index: 10;
}

/* Garantir que containers principais tenham largura máxima */
.container {
  width: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* Melhorar responsividade de imagens */
img {
  max-width: 100%;
  height: auto;
}

/* Garantir que elementos não ultrapassem a tela */
* {
  box-sizing: border-box;
}

/* --- DESKTOP --- */
@media (min-width: 1024px) {
  .navbar {
    padding: 30px 60px !important;
  }

  .metal-text {
    font-size: 2rem !important;
  }

  .year-text {
    font-size: 1.5rem !important;
  }

  .nav-links {
    gap: 40px !important;
  }

  .nav-links a {
    font-size: 1.1rem !important;
  }

  .footer-content {
    display: flex !important;
    justify-content: space-between;
    max-width: 1200px;
    margin: 0 auto;
    padding: 0 40px;
  }

  .col {
    flex: 1;
    text-align: left;
  }

  .brand-col {
    flex: 2;
  }
}
/* --- ESTILOS DO FOOTER --- */

.footer {
  background-color: #050505; /* Fundo preto quase total */
  border-top: 4px solid #ff0000; /* Linha vermelha grossa no topo */
  padding: 60px 20px 30px; /* Espaçamento interno */
  font-family: 'Helvetica Neue', Arial, sans-serif; /* Fonte legível para o footer */
  margin-top: auto; /* Garante que fica no final da página */
}

/* Container das 3 colunas */
.footer-content {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  flex-direction: column; /* Mobile: Coluna */
  gap: 40px;
}

/* --- Títulos e Textos --- */
.footer-brand {
  color: #ff0000; /* Metal Fest em vermelho */
  font-family: 'Oswald', sans-serif; /* Fonte do logo */
  font-size: 1.8rem;
  margin: 0 0 20px;
  font-weight: 500;
}

.footer-col h4 {
  color: #fff;
  font-size: 1.1rem;
  margin: 0 0 20px;
  font-weight: 500;
}

.footer-desc, .footer-col p, .footer-col li a {
  color: #9ca3af; /* Cinza claro suave */
  font-size: 0.95rem;
  line-height: 1.6;
  text-decoration: none;
  transition: color 0.2s;
}

.footer-col ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-col li { margin-bottom: 12px; }

.footer-col a:hover { color: #ff0000; }

.email-link {
  color: #9ca3af;
  text-decoration: underline;
  display: block;
  margin-top: 15px;
}

/* --- Ícones Sociais --- */
.social-icons {
  display: flex;
  justify-content: center;
  gap: 20px;
  margin-top: 25px;
}

.social-icons a {
  color: #9ca3af;
  transition: color 0.3s;
}

.social-icons a:hover {
  color: #ff0000;
}

/* --- Divisor e Bottom --- */
.footer-divider {
  max-width: 1200px;
  margin: 50px auto 30px;
  height: 1px;
  background-color: #333; /* Linha cinza escura sutil */
}

.footer-bottom {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  flex-direction: column; /* Mobile: empilhado */
  gap: 20px;
  color: #6b7280;
  font-size: 0.85rem;
}

.legal-links {
  display: flex;
  gap: 20px;
}

.legal-links a {
  color: #6b7280;
  text-decoration: none;
}
.legal-links a:hover { color: #fff; }

/* --- RESPONSIVIDADE (DESKTOP) --- */
@media (min-width: 1024px) {
  .footer { padding: 80px 50px 40px; }

  .footer-content {
    flex-direction: row; /* Colunas lado a lado */
    justify-content: space-between;
  }

  .brand-col { width: 40%; } /* Primeira coluna maior */
  .links-col { width: 20%; }
  .contact-col { width: 25%; }

  .footer-bottom {
    flex-direction: row; /* Lado a lado */
    justify-content: space-between;
    align-items: center;
  }
}
</style>