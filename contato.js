function sendWhatsApp(event) {
    event.preventDefault();

    const message = document.getElementById('message').value.trim();
    if (!message) return false;

    const phone = '5516981072615'; // Seu número com DDI + DDD
    const encodedMessage = encodeURIComponent(message);
    const url = `https://wa.me/${phone}?text=${encodedMessage}`;

    window.open(url, '_blank'); // Abre o WhatsApp em nova aba
    return false;
  }