const buttons = document.querySelectorAll('button');
// button.onclick = function () {};

const buttonClickHandler = (event) => {
  // console.log(event);

  // event.target.disabled = true;
  console.log(event);
};

const anotherbuttonClickHandler = () => {
  console.log('Button was clicked!');
};

// button.onclick = buttonClickHandler;
// button.onclick = anotherbuttonClickHandler;

const boundFun = buttonClickHandler.bind(this);

// button.addEventListener('click', buttonClickHandler);

// setTimeout(() => {
//   button.removeEventListener('click', buttonClickHandler);
// }, 2000);

// buttons.forEach((btn) => {
//   btn.addEventListener('mouseenter', buttonClickHandler);
// });

// window.addEventListener('scroll', (event) => {
//   console.log(event);
// });

const form = document.querySelector('form');
form.addEventListener('submit', (event) => {
  event.preventDefault();
  console.log(event);
});
