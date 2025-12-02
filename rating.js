const buttons=document.querySelectorAll('.js-one');
const sub=document.querySelector('.js-submit');

let selectedRating=null;

buttons.forEach(button => {
    button.addEventListener("click",()=>{

    if (button.classList.contains('first')) {
            button.classList.remove('first');
            selectedRating = null;
        } else {
            // Otherwise, remove 'first' from all buttons and select this one
            buttons.forEach(btn => btn.classList.remove('first'));
            button.classList.add('first');
            selectedRating = button.innerHTML;
        }
       
    })
});

sub.addEventListener('click', () => {
    if (selectedRating) {
        window.location.href = 'thank-you.html'; // go to display page
    } else {
        alert('Please select a rating before submitting!');
    }
     const rate=localStorage.setItem('rates' , selectedRating);
});


 

