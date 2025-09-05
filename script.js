// function showPopup() {
//     const productList = document.getElementById('productList').getElementsByTagName('li');
//     const popupList = document.getElementById('popupList');
//     popupList.innerHTML = ''; // Clear previous items
//     for (let item of productList) {
//         const li = document.createElement('li');
//         li.textContent = item.textContent;
//         popupList.appendChild(li);
//     }
//     document.getElementById('popup').style.display = 'block';
// }

// function closePopup() {
//     document.getElementById('popup').style.display = 'none';
// }

// function addToCart() {
//     alert('Item added to cart!');
//     closePopup();
// }

function showPopup() {
    document.getElementById('popup').style.display = 'flex';
}

function closePopup() {
    document.getElementById('popup').style.display = 'none';
}
function updateTotalPrice() {
    const cartList = document.getElementById('cartList');
    let total = 0;
    [...cartList.children].forEach(li => {
        const match = li.textContent.match(/RS\s*\d+(\.\d+)?/);
        if (match) {
            total += parseFloat(match[0].replace(/RS\s*/i, ''));
        }
    });
    document.getElementById('totalPrice').textContent = `Total: RS${total.toFixed(2)}`;
}
// function addSelectedToCart() {
//     const checked = document.querySelectorAll('#popupList input[type="checkbox"]:checked');
//     const cartList = document.getElementById('cartList');
//     checked.forEach(box => {
//         const itemName = box.getAttribute('data-name');
//         const price = box.getAttribute('data-price');
//         // Prevent duplicate items
//         if (![...cartList.children].some(li => li.dataset.name === itemName)) {
//             const li = document.createElement('li');
//             li.dataset.name = itemName;
//             li.textContent = `${itemName} - $${price} `;
//             // Add remove button
//             const removeBtn = document.createElement('button');
//             removeBtn.textContent = 'Remove';
//             removeBtn.className = 'remove-btn'; // Add this line
//             removeBtn.onclick = function() {
//                 cartList.removeChild(li);
//             };
//             li.appendChild(removeBtn);
//             cartList.appendChild(li);
//         }
//         box.checked = false;
//     });
//     closePopup();
 function addSelectedToCart() {
    const checked = document.querySelectorAll('#popupList input[type="checkbox"]:checked');
    const cartList = document.getElementById('cartList');
    checked.forEach(box => {
        const itemName = box.getAttribute('data-name');
        const price = box.getAttribute('data-price');
        // Prevent duplicate items
        if (![...cartList.children].some(li => li.dataset.name === itemName)) {
            const li = document.createElement('li');
            li.dataset.name = itemName;
            li.textContent = `${itemName} - RS ${price} `;
            // Add remove button
            const removeBtn = document.createElement('button');
            removeBtn.textContent = 'Remove';
            removeBtn.className = 'remove-btn';
            removeBtn.onclick = function() {
                cartList.removeChild(li);
                updateTotalPrice(); // Update total after removal
            };
            li.appendChild(removeBtn);
            cartList.appendChild(li);
        }
        box.checked = false;
    });
    updateTotalPrice(); // Update total after adding
    closePopup();
}