

const counts = document.querySelectorAll('.count');
const speed = 100;

counts.forEach((countWrapper) => {

  const counter = countWrapper.querySelector('.counter') || countWrapper;

  function updateCounter() {
    const target = Number(countWrapper.getAttribute('data-target')); 
    const current = Number(counter.innerText); 
    const increment = target / speed; 

    if (current < target) {
      counter.innerText = Math.ceil(current + increment); 
      setTimeout(updateCounter, 10); 
    } else {
      counter.innerText = target; 
    }
  }

  updateCounter();
});
