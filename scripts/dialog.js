const openButton = document.querySelector('.save-button');
const dialogWindow = document.querySelector('.dialog');
const closeButton = document.querySelector('.dialog__button');

if (openButton && dialogWindow) {
  openButton.addEventListener('click', () => {
    if (typeof dialogWindow.showModal === 'function') {
      dialogWindow.showModal();
    } else {
      dialogWindow.setAttribute('open', '');
    }
  });
}

if (closeButton && dialogWindow) {
  closeButton.addEventListener('click', () => {
    if (typeof dialogWindow.close === 'function') {
      dialogWindow.close();
    } else {
      dialogWindow.removeAttribute('open');
    }
  });
}

if (dialogWindow) {
  dialogWindow.addEventListener('click', (event) => {
    if (event.target === dialogWindow) {
      dialogWindow.close();
    }
  });
}
