document.addEventListener("DOMContentLoaded", () => {
    const track = document.querySelector('.carousel-track');
    const next = document.querySelector('.next');
    const prev = document.querySelector('.prev');

    let cards = document.querySelectorAll('.carousel .card');

    // para duplicar cards
    cards.forEach(card => {
        const clone = card.cloneNode(true);
        track.appendChild(clone);
    });

    const cardWidth = cards[0].offsetWidth + 20;
    const totalCards = cards.length;

    let position = 0;

    function moveCarousel(direction) {
        position += direction * cardWidth;

        track.style.transition = "transform 0.4s ease";
        track.style.transform = `translateX(${position}px)`;

        //LOOP hacia la derecha
        if (Math.abs(position) >= cardWidth * totalCards) {
            setTimeout(() => {
                track.style.transition = "none";
                position = 0;
                track.style.transform = `translateX(0px)`;
            }, 400);
        }

        //LOOP hacia la izquierda
        if (position > 0) {
            setTimeout(() => {
                track.style.transition = "none";
                position = -cardWidth * totalCards;
                track.style.transform = `translateX(${position}px)`;
            }, 400);
        }
    }

    next.addEventListener('click', () => moveCarousel(-1));
    prev.addEventListener('click', () => moveCarousel(1));

    // autoplay
    setInterval(() => {
        moveCarousel(-1);
    }, 2500);
});