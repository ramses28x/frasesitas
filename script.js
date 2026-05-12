const quoteText = document.getElementById('quote');
const authorText = document.getElementById('author');
const newQuoteBtn = document.getElementById('new-quote');

// Función para obtener frases de una API externa
async function getInfiniteQuote() {
    newQuoteBtn.disabled = true;
    quoteText.textContent = "Cargando frase...";
    authorText.textContent = "";

    try {
        // Usamos una API gratuita de frases célebres
        const response = await fetch("https://api.allorigins.win/get?url=" + encodeURIComponent("https://zenquotes.io/api/random"));
        const data = await response.json();
        const json = JSON.parse(data.contents);

        // La API devuelve un array, tomamos el primer elemento
        quoteText.textContent = `"${json[0].q}"`;
        authorText.textContent = `- ${json[0].a}`;
    } catch (error) {
        quoteText.textContent = "¡Ups! Algo salió mal. Inténtalo de nuevo.";
        console.error("Error al obtener la frase:", error);
    } finally {
        newQuoteBtn.disabled = false;
    }
}

// Evento para el botón
newQuoteBtn.addEventListener('click', getInfiniteQuote);

// Generar la primera frase al abrir la web
getInfiniteQuote();