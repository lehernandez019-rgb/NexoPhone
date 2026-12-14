// inicialiar para los iconos de lucide //




         // testimonio activo del carrusel


document.addEventListener("DOMContentLoaded", () => {
  // inicializar íconos de Lucide
  if (window.lucide) {
    lucide.createIcons();
  }});


  // reproducir video
// Selecciona todas las tarjetas que contienen un video.
const videoCards = document.querySelectorAll('[data-video-card]');




// Detecta si el dispositivo dispone de ratón/trackpad y puede usar hover.
const hoverAvailable = window.matchMedia('(hover: hover) and (pointer: fine)');




/**
Actualiza el texto, el icono y los atributos accesibles del botón.
@param {HTMLElement} card - Tarjeta que contiene el video.
@param {boolean} isPlaying - Indica si el video se está reproduciendo.
 */
function updateVideoButton(card, isPlaying) {
  const toggleButton = card.querySelector('[data-video-toggle]');
  const toggleText = card.querySelector('[data-toggle-text]');
  const toggleIcon = card.querySelector('[data-toggle-icon]');




  if (!toggleButton || !toggleText || !toggleIcon) return;




  toggleButton.setAttribute('aria-pressed', String(isPlaying));
  toggleButton.setAttribute(
    'aria-label',
    isPlaying ? 'Pausar video' : 'Reproducir video'
  );




  toggleText.textContent = isPlaying ? 'Pausar video' : 'Reproducir video';
  toggleIcon.textContent = isPlaying ? 'Ⅱ' : '▶';
}




/**
Reproduce el video de una tarjeta.
play() devuelve una promesa; se captura el error por si el navegador
bloquea la reproducción automática.
@param {HTMLElement} card - Tarjeta del video.
 */
async function playCardVideo(card) {
  const video = card.querySelector('[data-hover-video]');
  if (!video) return;




  try {
    // El video está silenciado para permitir la reproducción automática.
    video.muted = true;
    await video.play();
    card.classList.add('is-playing');
    updateVideoButton(card, true);
  } catch (error) {
    // Si el navegador no permite reproducirlo, se conserva el estado visual.
    console.warn('No se pudo iniciar el video:', error);
    updateVideoButton(card, false);
  }
}




/**
Pausa el video y lo devuelve al primer fotograma.
@param {HTMLElement} card - Tarjeta del video.
 */
function pauseCardVideo(card) {
  const video = card.querySelector('[data-hover-video]');
  if (!video) return;




  video.pause();




  // Volver al inicio permite que el video arranque desde el principio
  // cada vez que el usuario vuelva a pasar el cursor por encima.
  try {
    video.currentTime = 0;
  } catch (error) {
    // Algunos navegadores pueden no permitir cambiar currentTime antes
    // de que los metadatos del video estén disponibles.
  }




  card.classList.remove('is-playing');
  updateVideoButton(card, false);
}




// Configuración individual de cada tarjeta de video.
videoCards.forEach((card) => {
  const video = card.querySelector('[data-hover-video]');
  const toggleButton = card.querySelector('[data-video-toggle]');




  if (!video) return;




  // Estado inicial del botón.
  updateVideoButton(card, false);




  // En computadoras: comenzar al entrar con el cursor.
  card.addEventListener('pointerenter', (event) => {
    if (hoverAvailable.matches && event.pointerType === 'mouse') {
      playCardVideo(card);
    }
  });




  // En computadoras: pausar al salir de la tarjeta.
  card.addEventListener('pointerleave', (event) => {
    if (hoverAvailable.matches && event.pointerType === 'mouse') {
      pauseCardVideo(card);
    }
  });




  // En celular/tablet: el botón permite iniciar y pausar el video con un toque.
  if (toggleButton) {
    toggleButton.addEventListener('click', () => {
      if (video.paused) {
        playCardVideo(card);
      } else {
        video.pause();
        card.classList.remove('is-playing');
        updateVideoButton(card, false);
      }
    });
  }




  // Si el video termina por alguna razón, sincroniza el control.
  video.addEventListener('pause', () => {
    if (video.currentTime > 0 && !hoverAvailable.matches) {
      card.classList.remove('is-playing');
      updateVideoButton(card, false);
    }
  });
});

// Menu de NexoPhone //

const productosnexophonemenu = [
    {
      id: 1,
      nombre: "IPHONE 16e",
      categoria: "celulares",
      image:"img/16e.jpg",
      etiqueta: "Escencial",
      descripcion: "Potencia, elegancia y rendimiento excepcional en un diseño moderno con chip A18.",
      precio: 19999
    },
    {
      id: 2,
      nombre: "IPHONE 16",
      categoria: "celulares",
      image: "img/16.jpg",
      etiqueta: "Mas vendido",
      descripcion: "Diseño sofisticado, cámara avanzada y rendimiento extraordinario para tu día a día.",
      precio: 19999
    },
    {
      id: 3,
      nombre: "IPHONE 16 Plus",
      categoria: "celulares",
      image:"img/16plus.jpg",
      etiqueta: "Pantalla XL",
      descripcion: "Disfruta una pantalla de 6.7 pulgadas, gran autonomía y una experiencia visual envolvente.",
      precio: 22999
    },
    {
      id: 4,
      nombre: "IPHONE 16 Pro",
      categoria: "celulares",
      image:"img/16pro.jpg",
      etiqueta: "PREMIUM",
      descripcion: "Diseño de titanio, cámaras profesionales y potencia superior con el chip A18 Pro.",
      precio: 25999
    },
    {
      id: 5,
      nombre: "IPHONE 16 PRO MAX",
      categoria: "celulares",
      image:"img/16max.jpg",
      etiqueta: "Alta Gama",
      descripcion: "Crujientes papas doradas con sal de mar y dip de ajo rostizado.",
      precio: 30900
    },
    {
      id: 6,
      nombre: "IPHONE 17",
            categoria: "elulares",
      image:"img/17.jpg",
      etiqueta: "Nueva Generacion",
      descripcion: "Innovación, fluidez y tecnología avanzada con un diseño que destaca en cada detalle.",
      precio: 19999
    },
     {
      id: 6,
      nombre: "IPHONE 17",
      categoria: "celulares",
      image:"img/17.jpg",
      etiqueta: "Nueva Generacion",
      descripcion: "Innovación, fluidez y tecnología avanzada con un diseño que destaca en cada detalle.",
      precio: 19999
    },
    {
      id: 7,
      nombre: "IPHONE AIR",
      categoria: "celulares",
      image:"img/17plus.jpg",
      etiqueta: "Ultradelgado",
      descripcion: "Diseño ligero, elegante y sofisticado con tecnología de última generación.",
      precio: 25999
    },
    {
      id: 8,
      nombre: "IPHONE 17 PRO",
      categoria: "celulares",
      image:"img/17pro.jpg",
      etiqueta: "Exclusivo",
      descripcion: "Potencia profesional, cámaras avanzadas y rendimiento de última generación.",
      precio: 28499
    },
    {
      id: 9,
      nombre: "IPHONE 17 PRO MAX",
      categoria: "celulares",
      image:"img/17max.jpg",
      etiqueta: "Elite",
      descripcion: "La máxima experiencia en tecnología, rendimiento, fotografía y autonomía.",
      precio: 30999
    },
    {
      id: 10,
      nombre: "AIRPODS PRO 3",
      categoria: "audifonos",
      image:"img/podspro3.jpg",
      etiqueta: "Sonido Pro",
      descripcion: "Sonido envolvente, cancelación activa de ruido y comodidad excepcional.",
      precio: 5799
    },
    {
      id: 11,
      nombre: "AIRPODS 4",
      categoria: "audifonos",
      image:"img/pods4.jpg",
      etiqueta: "Mas vendido",
      descripcion: "Audio de alta calidad, diseño cómodo y conexión inalámbrica instantánea.",
      precio: 2999
    },
    {
      id: 12,
      nombre: "AIRPODS MAX",
      categoria: "audifonos",
      image:"img/podsmax.jpg",
      etiqueta: "Luxury Audio",
      descripcion: "Experiencia sonora premium, audio espacial y diseño de máxima elegancia.",
      precio: 12999
    },
    {
      id: 13,
      nombre: "APPLE WATCH SE 3",
      categoria: "extras",
      image:"img/watch3.jpg",
      etiqueta: "Smart Life",
      descripcion: "Monitorea tu actividad física y mantente conectado con un diseño moderno.",
      precio: 5999
    },
    {
      id: 14,
      nombre: "APPLE WATCH ULTRA 3",
      categoria: "extras",
      image:"img/watchult3.jpg",
      etiqueta: "Extreme",
      descripcion: "Máxima resistencia, precisión y rendimiento para tus aventuras y entrenamientos.",
      precio: 19999
    },
    {
      id: 15,
      nombre: "APPLE WATCH SERIES 11",
      categoria: "extras",
      image:"img/watch11.jpg",
      etiqueta: "Premium",
      descripcion: "Tecnología avanzada para tu salud, actividad física y conectividad diaria.",
      precio: 9999
    },
    {
      id: 16,
      nombre: "APPLE AIRTAG",
      categoria: "extras",
      image:"img/tag.jpg",
      etiqueta: "Esencial",
      descripcion: "Localiza tus objetos personales de manera sencilla, rápida y precisa.",
      precio: 699
    },
    {
      id: 17,
      nombre: "CARGADOR MAGSAFE",
      categoria: "extras",
      image:"img/cargador.jpg",
      etiqueta: "Wireless",
      descripcion: "Carga inalámbrica magnética con un diseño compacto, práctico y elegante.",
      precio: 999
    },
    {
      id: 18,
      nombre: "ADAPTADOR USB-C 20W",
      categoria: "extras",
      image:"img/cubo.jpg",
      etiqueta: "Fast Charge",
      descripcion: "Carga rápida y eficiente para tus dispositivos Apple con conexión USB-C.",
      precio: 549
    },
      ];



    

  // filtro para selccionar los alimentos, productos, etc //

 const gridProductos = document.getElementById("nexophone-grid");
const botonesCategoria = document.querySelectorAll(".category-pill");


const cartTrigger = document.getElementById("cart-trigger");
const cartDrawer = document.getElementById("cart-drawer");
const cartBackdrop = document.getElementById("cart-nexophone");
const cartClose = document.getElementById("cart-close");
const cartItemsContainer = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const cartClear = document.getElementById("cart-clear");
const cartCheckout = document.getElementById("cart-checkout");


let carrito = [];
let categoriaActual = "todos";


// 1. Renderizar productos según la categoría seleccionada
function renderizarProductos(categoria) {
  if (!gridProductos) return;


  const productosFiltrados =
    categoria === "todos"
      ? productosnexophonemenu
      : productosnexophonemenu.filter((item) => item.categoria === categoria);


  if (productosFiltrados.length === 0) {
    gridProductos.innerHTML = `<p class="cart-empty">No hay productos disponibles en esta categoría.</p>`;
    return;
  }


  gridProductos.innerHTML = productosFiltrados
    .map((producto) => {
      // Usa la imagen personalizada de tu carpeta o una por defecto si aún no la asignas
      const rutaImagen = producto.image || "img/16e.jpg"; 


      return `
        <article class="product-card">
          <div class="product-card__img-wrap">
            <img
              class="product-card__img"
              src="${rutaImagen}"
              alt="${producto.nombre}"
              loading="lazy"
            />
            <span class="product-card__badge">${producto.etiqueta}</span>
          </div>
          <div class="product-card__body">
            <h3 class="product-card__title">${producto.nombre}</h3>
            <p class="product-card__desc">${producto.descripcion}</p>
            <div class="product-card__footer">
              <span class="product-card__price">$${producto.precio} MXN</span>
              <button
                class="btn-add-cart"
                type="button"
                onclick="agregarAlCarrito(${producto.id})"
              >
                <i class="fa-solid fa-plus" aria-hidden="true"></i> Agregar
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}


// 2. Eventos para los botones de categorías
botonesCategoria.forEach((boton) => {
  boton.addEventListener("click", () => {
    botonesCategoria.forEach((btn) => {
      btn.classList.remove("is-active");
      btn.setAttribute("aria-selected", "false");
    });


    boton.classList.add("is-active");
    boton.setAttribute("aria-selected", "true");


    categoriaActual = boton.dataset.category;
    renderizarProductos(categoriaActual);
  });
});


// 3. Funciones del carrito de compras
function abrirCarrito() {
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartBackdrop.hidden = false;
}


function cerrarCarrito() {
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartBackdrop.hidden = true;
}


function agregarAlCarrito(idProducto) {
  const producto = productosnexophonemenu.find((item) => item.id === idProducto);
  if (!producto) return;


  const existente = carrito.find((item) => item.id === idProducto);
  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({
      ...producto,
      image: producto.image || "img/16e.jpg",
      cantidad: 1
    });
  }


  actualizarCarritoUI();
  abrirCarrito();
}


function cambiarCantidad(idProducto, delta) {
  const item = carrito.find((prod) => prod.id === idProducto);
  if (!item) return;


  item.cantidad += delta;
  if (item.cantidad <= 0) {
    eliminarDelCarrito(idProducto);
    return;
  }


  actualizarCarritoUI();
}


function eliminarDelCarrito(idProducto) {
  carrito = carrito.filter((item) => item.id !== idProducto);
  actualizarCarritoUI();
}


function actualizarCarritoUI() {
  const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  const totalPrecio = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
  );


  cartCount.textContent = totalUnidades;
  cartTotal.textContent = `$${totalPrecio} MXN`;


  if (carrito.length === 0) {
    cartItemsContainer.innerHTML = `<p class="cart-empty">Tu carrito está vacío. Agrega productos desde el menú.</p>`;
    return;
  }


  cartItemsContainer.innerHTML = carrito
    .map(
      (item) => `
      <div class="cart-item">
        <img
          class="cart-item__thumb"
          src="${item.image}"
          alt="${item.nombre}"
        />
        <div class="cart-item__info">
          <h4>${item.nombre}</h4>
          <p>$${item.precio} MXN c/u &middot; Subtotal: $${item.precio * item.cantidad} MXN</p>
        </div>
        <div class="cart-item__controls">
          <button
            class="qty-btn"
            type="button"
            aria-label="Disminuir cantidad"
            onclick="cambiarCantidad(${item.id}, -1)"
          >-</button>
          <span>${item.cantidad}</span>
          <button
            class="qty-btn"
            type="button"
            aria-label="Aumentar cantidad"
            onclick="cambiarCantidad(${item.id}, 1)"
          >+</button>
          <button
            class="cart-remove-btn"
            type="button"
            aria-label="Eliminar producto"
            onclick="eliminarDelCarrito(${item.id})"
          >
            <i class="fa-solid fa-trash" aria-hidden="true"></i>
          </button>
        </div>
      </div>
    `
    )
    .join("");
}


// 4. Eventos de apertura, cierre, vaciado y compra
if (cartTrigger) cartTrigger.addEventListener("click", abrirCarrito);
if (cartClose) cartClose.addEventListener("click", cerrarCarrito);
if (cartBackdrop) cartBackdrop.addEventListener("click", cerrarCarrito);


if (cartClear) {
  cartClear.addEventListener("click", () => {
    carrito = [];
    actualizarCarritoUI();
  });
}


if (cartCheckout) {
  cartCheckout.addEventListener("click", () => {
    if (carrito.length === 0) {
      alert("Tu carrito está vacío. Agrega al menos un producto.");
      return;
    }
    alert(`¡Gracias por tu pedido en La Toña! Total a pagar: ${cartTotal.textContent}`);
    carrito = [];
    actualizarCarritoUI();
    cerrarCarrito();
  });
}


// Inicializar catálogo al cargar la página
renderizarProductos(categoriaActual);