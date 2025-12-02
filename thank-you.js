const ratings=localStorage.getItem('rates');

const dispalys=[{
    img:"images/illustration-thank-you.svg",
    word:"Thank you!",
    description:"  We appreciate you taking the time to give a rating.   If you ever need more support,  don’t hesitate to get in touch!"
}];
    let disHTML='';
dispalys.forEach((display)=>{
    disHTML+= `  
     <div>
        <img src="${display.img}" alt=Thank you illustartion>
        <div class="result">You selected ${ratings} out of 5</div>
        <h2>${display.word}</h2>
        <p class="description">${display.description}</p>
     </div>
    ` 
});
document.querySelector('.js-display')
  .innerHTML=disHTML;






/*const displayDiv = document.querySelector('.js-display');
if (ratings) {
    displayDiv.innerHTML = `You selected: ${ratings}`;
} else {
    displayDiv.innerHTML = 'No rating selected.';
}*/





