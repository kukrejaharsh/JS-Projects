const buttons = document.querySelectorAll(".button");
const canvas = document.querySelector('.canvas');

buttons.forEach(function(button){
    button.addEventListener("click", function(e) {
        if (e.target.id =='grey') {
            canvas.style.backgroundColor = e.target.id;
          }
          if (e.target.id == 'white') {
            canvas.style.backgroundColor = e.target.id;
          }
          if (e.target.id == 'blue') {
            canvas.style.backgroundColor = e.target.id;
          } 
          if (e.target.id == 'yellow') {
            canvas.style.backgroundColor = e.target.id;
          }
    })
})