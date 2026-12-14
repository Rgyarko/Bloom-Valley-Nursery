document.addEventListener('DOMContentLoaded', function () {
  //// get cart items from sessionStorage
  let cartItems = JSON.parse(sessionStorage.getItem('cartItems')) || [];

  ///cart elements
  const viewCartButton = document.querySelector('.view-cart-button');
  const cartModal = document.getElementById('cart-modal');
  const closeCartButton = document.getElementById('close-cart-modal');
  const clearCartButton = document.getElementById('clear-cart-button');
  const processOrderButton = document.getElementById('process-order-button');

  const cartList = document.getElementById('cart-items');

  //add to cart button
  const addToCartButtons = document.querySelectorAll('.add-to-cart-button');

  addToCartButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      const itemName = button.getAttribute('data-item');

      if (itemName) {
        addToCart(itemName);
      }
    });
  });

  function addToCart(itemName) {
    cartItems.push(itemName);

    sessionStorage.setItem('cartItems', JSON.stringify(cartItems));

    showMessage(itemName + ' was added to the cart.');
  }

  //open cart modal
  if (viewCartButton) {
    viewCartButton.addEventListener('click', function () {
      displayCartItems();
      openCartModal();
    });
  }

  function openCartModal() {
    if (cartModal) {
      cartModal.style.display = 'flex';
    }
  }

  function closeCartModal() {
    if (cartModal) {
      cartModal.style.display = 'none';
    }
  }

  if (closeCartButton) {
    closeCartButton.addEventListener('click', function () {
      closeCartModal();
    });
  }

  //close modal when clicking outside modal content
  if (cartModal) {
    cartModal.addEventListener('click', function (event) {
      if (event.target === cartModal) {
        closeCartModal();
      }
    });
  }

  ///display products in cart
  function displayCartItems() {
    if (!cartList) {
      return;
    }

    cartList.innerHTML = '';

    if (cartItems.length === 0) {
      const emptyMessage = document.createElement('li');
      emptyMessage.textContent = 'Your cart is empty.';
      cartList.appendChild(emptyMessage);
      return;
    }

    cartItems.forEach(function (itemName, index) {
      const listItem = document.createElement('li');
      listItem.textContent = itemName + '';

      const removeButton = document.createElement('button');
      removeButton.type = 'button';
      removeButton.textContent = 'Remove';

      removeButton.addEventListener('click', function () {
        removeCartItem(index);
      });

      listItem.appendChild(removeButton);
      cartList.appendChild(listItem);
    });
  }

  ///removeCartItems

  function removeCartItem(index) {
    cartItems.splice(index, 1);

    sessionStorage.setItem('cartItems', JSON.stringify(cartItems));

    displayCartItems();
  }

  //clear cart
  if (clearCartButton) {
    clearCartButton.addEventListener('click', function () {
      cartItems = [];

      sessionStorage.removeItem('cartItems');

      displayCartItems();
      showMessage('cart cleared');
      closeCartModal();
    });
  }

  //process order
  if (processOrderButton) {
    processOrderButton.addEventListener('click', function () {
      if (cartItems.length === 0) {
        showMessage('Your cart is empty.');
        return;
      }

      cartItems = [];

      sessionStorage.removeItem('cartItems');
      displayCartItems();
      showMessage('Your order has been processed.');
      closeCartModal();
    });
  }

  function showMessage(message) {
    alert(message);
  }

  /////feedback Form

  const feedbackForm = document.querySelector('#Feedback form');

  if (feedbackForm) {
    feedbackForm.addEventListener('submit', function (event) {
      event.preventDefault();

      const fname = document.getElementById('fname').value.trim();

      const lname = document.getElementById('lname').value.trim();

      const email = document.getElementById('email').value.trim();

      console.log('First name:', fname);
      console.log('Last name:', lname);
      console.log('Email:', email);

      showMessage(
        'Thank you,' +
          fname +
          '' +
          lname +
          '! Your feedback has been submitted.'
      );

      feedbackForm.reset();
    });
  }
});
