function createDesktopBasketItembtns (item, itemTotal) {
    return`
    <span class="item_info">${item.title} x${item.quantity} - ${itemTotal.toFixed(2)}$</span>
    <div class="item_buttons">
        <button class="basket_minus" data-id="${item.id}">-</button>
        <button class="basket_plus" data-id="${item.id}">+</button>
        <button class="trash" data-id="${item.id}"><img src="./assets/icons/mull.png" alt=""></button>
    </div>
    `;
}

function basketItemString(item, itemTotal) {
    return`
        <div class="basket_item">
            ${createDesktopBasketItembtns(item, itemTotal)}
        </div>
    `;
}

function orderButton() {
    order_button.onclick = function() {
        basket.length = 0;
        total = 0;
        updateBasketDisplay();
        basketMenuDesktop.innerText = "Vielen Dank für Ihre Bestellung";
    };
}
