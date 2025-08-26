const cards = document.getElementsByClassName('card');
const allImages = document.getElementsByClassName('card-image');
const movesDisplay = document.querySelector('.move-counter');
const restart = document.getElementById('restart');

let toggledCardsArray = [];
let move = 0;
let winCount = 0;

// Image data for shuffling
const imagesLinkarray = [
    { id: 1, Image: 'https://media.geeksforgeeks.org/wp-content/uploads/20231122105630/gfgImage.png' ,newAlt: 'HTML Image' },
    { id: 2, Image: 'https://media.geeksforgeeks.org/wp-content/uploads/20231122102834/JSImage.jpg', newAlt: 'JavaScript Image' },
    { id: 3, Image: 'https://media.geeksforgeeks.org/wp-content/uploads/20231122102834/CSS3Image.png', newAlt: 'CSS Image' },
    { id: 4, Image: 'https://media.geeksforgeeks.org/wp-content/uploads/20231122102834/JSImage.jpg', newAlt: 'JavaScript Image' },
    { id: 5, Image: 'https://media.geeksforgeeks.org/wp-content/uploads/20231122102835/html5Image.png', newAlt: 'HTML Image' },
    { id: 6, Image: 'https://media.geeksforgeeks.org/wp-content/uploads/20231122102833/vueImage.png', newAlt: 'Vue Image' },
    { id: 7, Image: 'https://media.geeksforgeeks.org/wp-content/uploads/20231122102834/CSS3Image.png', newAlt: 'CSS Image' },
    { id: 8, Image: 'https://media.geeksforgeeks.org/wp-content/uploads/20231122102833/reactImage.png', newAlt: 'React Image' },
    { id: 9, Image: 'https://media.geeksforgeeks.org/wp-content/uploads/20231122102833/vueImage.png', newAlt: 'Vue Image' },
    { id: 10, Image: 'https://media.geeksforgeeks.org/wp-content/uploads/20231122102833/AngularImage.png', newAlt: 'Angular Image' },
    { id: 11, Image: 'https://media.geeksforgeeks.org/wp-content/uploads/20231122102833/reactImage.png', newAlt: 'React Image' },
    { id: 12, Image: 'https://media.geeksforgeeks.org/wp-content/uploads/20231122102833/AngularImage.png', newAlt: 'Angular Image' }
];

// Shuffle and reset game
const restartGame = () => {
    const toggledCards = document.querySelectorAll('.card.toggled');
    imagesLinkarray.sort(() => Math.random() - 0.5);
    toggledCards.forEach(card => card.classList.remove('toggled'));

    toggledCardsArray = [];
    move = 0;
    winCount = 0;
    movesDisplay.innerText = `Moves: ${move}`;

    Array.from(allImages).forEach((img, index) => {
        img.src = imagesLinkarray[index].Image;
        img.alt = imagesLinkarray[index].newAlt;
        img.id = imagesLinkarray[index].id;
    });
};

restart.addEventListener('click', restartGame);

// Game logic
Array.from(cards).forEach(card => {
    card.addEventListener('click', function () {
        if (toggledCardsArray.length < 2 && !this.classList.contains('toggled')) {
            this.classList.add('toggled');
            toggledCardsArray.push(this);

            if (toggledCardsArray.length === 2) {
                const img1 = toggledCardsArray[0].querySelector('.card-image');
                const img2 = toggledCardsArray[1].querySelector('.card-image');

                move++;
                movesDisplay.innerText = `Moves: ${move}`;

                if (img1.id === img2.id) {
                    winCount++;
                    toggledCardsArray = [];

                    if (winCount === 6) {
                        setTimeout(() => {
                            alert(`Congratulations! You won the game in ${move} moves.`);
                        }, 300);
                    }
                } else {
                    setTimeout(() => {
                        toggledCardsArray[0].classList.remove('toggled');
                        toggledCardsArray[1].classList.remove('toggled');
                        toggledCardsArray = [];
                    }, 500);
                }
            }
        }
    });
});
