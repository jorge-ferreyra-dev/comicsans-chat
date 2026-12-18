const app = document.querySelector('#app');
const footer = document.querySelector('.footer');
const links = document.querySelectorAll('.nav-link');
const btnHamburguesa = document.querySelector('.btn-hamburguesa');
const nav = document.querySelector('.nav');

function renderHome () {
    document.body.classList.remove('pagina-chat');
    footer.style.display = '';
    app.innerHTML = `
        <section class="hero">
            <h1>La ficción está a un mensaje de distancia.</h1>
            <p>Conversá con tus personajes favoritos y descubrí una nueva forma de interactuar con sus universos.</p>
        </section>

        <article class="card-personaje">
            <div class="contenedor-imagen">
                <img src="/assets/images/tony-stark.jpeg" alt="Tony Stark" class="img-personaje">
            </div>

            <div class="info-personaje">
                <p class="franquicia-personaje">Marvel · Iron Man</p>
                <h2>Tony Stark</h2>
                <p class="descripcion-personaje">Genio, inventor y superhéroe. Conversá con una de las mentes más brillantes del universo Marvel, con su característico ingenio y sarcasmo.</p>
        
                <a href="/chat" class="btn-chat">Empezar a chatear</a>
            </div>
        </article>

        <p class="aviso-ia">Conversaciones simuladas mediante IA.</p>`
};

function renderChat () {
    document.body.classList.add('pagina-chat');
    footer.style.display = 'none';
    app.innerHTML = `
        <section class="chat">
            <div class="chat-encabezado">
                <img src="/assets/images/tony-stark.jpeg" alt="" class="chat-avatar" >

                <div class="chat-info">
                    <h1>Tony Stark</h1>
                    <p>Marvel · Iron Man</p>
                </div>
            </div>

            <div class="chat-mensajes" id="chat-mensajes">
                <div class="mensaje mensaje-personaje">
                    <p>Soy Tony Stark. Espero que tengas una pregunta interesante.</p>
                </div>

                <div class="mensaje mensaje-usuario">
                    <p>¿Cómo funciona tu armadura?</p>
                </div>

                <div class="mensaje mensaje-personaje">
                    <p>Ingeniería avanzada, inteligencia artificial y un poco de genialidad. Principalmente lo último.</p>
                </div>

                <div class="chat-escribiendo" id="chat-escribiendo">
                    <span></span>
                    <span></span>
                    <span></span>
                    <p>Tony Stark está escribiendo...</p>
                </div>

                <p class="chat-error" id="chat-error">No se pudo obtener una respuesta. Intentá nuevamente.</p>

            </div>
            
            <div class="chat-envio">
                    <form class="chat-formulario" id="chat-formulario">
                        <label for="chat-input" class="visually-hidden">Mensaje</label>
                        <input type="text" placeholder="Escribí tu mensaje..." class="chat-input" id="chat-input" required>
                        <button type="submit" class="btn-enviar">Enviar</button>
                    </form>

                    <p class="aviso-ia">Conversaciones simuladas mediante IA.</p>
            </div>

        </section>`
}

function renderAbout () {
    document.body.classList.remove('pagina-chat');
    footer.style.display = '';
    app.innerHTML = `
        <section class="about-intro">
            <h1>Sobre nosotros</h1>
            <p>Conocé el proyecto que acerca tus personajes favoritos al mundo real.</p>
        </section>

        <div class="about-contenido">
            <article class="about-card">
                <h2>El proyecto</h2>
                <p>ComicSans Chat es una aplicación web que permite conversar con personajes ficticios mediante inteligencia artificial. Un proyecto educativo desarrollado para ComicSansCon.</p>
            </article>

            <article class="about-card">
                <h2>¿Cómo funciona?</h2>
                <p>Iniciá una conversación, escribí tu mensaje y recibí respuestas generadas por inteligencia artificial que simulan la personalidad del personaje.</p>
            </article>

            <article class="about-card">
                <div class="about-personaje">
                    <img src="/assets/images/tony-stark.jpeg" alt="" class="about-avatar" >
                    <div class="about-personaje-info">
                        <h2>Tony Stark</h2>
                        <p class="franquicia-personaje">Marvel · Iron Man</p>
                    </div>
                </div>
                <p>Genio, inventor y superhéroe. Su inteligencia, creatividad y sarcasmo inspiran la personalidad de nuestro primer personaje.</p>
            </article>

            <article class="about-card">
                <h2>Tecnologías utilizadas</h2>

                
                <ul class="about-tecnologias">
                    <li class="tecnologia-item">HTML5</li>
                    <li class="tecnologia-item">CSS3</li>
                    <li class="tecnologia-item">JavaScript</li>
                    <li class="tecnologia-item">Gemini</li>
                    <li class="tecnologia-item">Vercel</li>
                    <li class="tecnologia-item">Vitest</li>
                </ul>
            </article>

        </div>

        <div class="about-cierre">
            <p class="about-aviso">Proyecto educativo no oficial. Las conversaciones son simuladas mediante inteligencia artificial.</p>
            <a class="btn-chat" href="/chat">Empezar a chatear</a>
        </div>`
}

function router () {
    const path = window.location.pathname;

    if (path === '/home') {
        return renderHome();
    } if (path === '/chat') {
        return renderChat();
    } if (path === '/about') {
        return renderAbout();
    } else {
            return renderHome();
    }
};

function navigate (path) {
    history.pushState(null, '', path);
    router();
}

router();


links.forEach((link) => {
    link.addEventListener('click', (event) => {
        const href = link.getAttribute('href');
        event.preventDefault();
        navigate(href);
        nav.classList.remove('nav-abierta');
        btnHamburguesa.setAttribute('aria-expanded', 'false');
        btnHamburguesa.setAttribute('aria-label', 'Abrir menú');
    });
});

app.addEventListener('click', (event) => {
    if (event.target.classList.contains('btn-chat')) {
        event.preventDefault();
        const href = event.target.getAttribute('href');
        navigate(href);
    }
});

window.addEventListener('popstate', () => {
    router();
});

btnHamburguesa.addEventListener('click', () => {
    nav.classList.toggle('nav-abierta');
    if (nav.classList.contains('nav-abierta')) {
        btnHamburguesa.setAttribute('aria-expanded', 'true');
        btnHamburguesa.setAttribute('aria-label', 'Cerrar menú');
    } else {
        btnHamburguesa.setAttribute('aria-expanded', 'false');
        btnHamburguesa.setAttribute('aria-label', 'Abrir menú');
    }
});