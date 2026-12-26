# Paradise Pizzeria

A German-language restaurant menu with an interactive shopping basket. Built with **HTML, CSS and vanilla JavaScript**.

## Screenshots

![Paradise Pizzeria menu with four items in the basket](docs/screenshots/basket.webp)

## Try the basket

1. Add a Margherita and a side dish.
2. Increase the pizza quantity and check the item count and total.
3. Remove the side dish, then decrease the remaining quantity to see the basket update.

This is a front-end exercise. Use it to explore the ordering interface without placing a real order.

## Code guide

| File | What to look for |
| --- | --- |
| [index.html](index.html) | Menu categories, dishes and basket controls |
| [scripts/db.js](scripts/db.js) | Product data |
| [script.js](script.js) | Basket state, quantity changes and DOM updates |
| [scripts/template.js](scripts/template.js) | Markup for dynamically rendered content |

## Run locally

Clone the repository and start a static server from its root. For example, with Python 3:

```sh
git clone https://github.com/ChristianMulugeta/BESTELLAPP.git
cd BESTELLAPP
python3 -m http.server 8000 --bind 127.0.0.1
```

Open [localhost:8000](http://localhost:8000/) in your browser. You can also use the Live Server extension in VS Code.
