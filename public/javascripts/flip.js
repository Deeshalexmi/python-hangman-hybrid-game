document.addEventListener('DOMContentLoaded', function() {
   const cards = document.querySelectorAll('.card-wrapper');

   cards.forEach(card => {
       card.addEventListener('click', function(event) {
           event.stopPropagation();
           
           // Log the clicked card
           console.log('Clicked card:', event.currentTarget);
           
           const cardElement = event.currentTarget.querySelector('.thecard');
           cardElement.classList.toggle('flip');
       });
   });
});
