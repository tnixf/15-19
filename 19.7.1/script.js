import { Delivery } from './delivery.js';

const deliveryArr = [
  new Delivery("Ольга", "ул. Вымыслов, д. 12", 8),
  new Delivery("Дмитрий", "ул. Задачная, д. 7", 3),
  new Delivery("Оля", "ул. Ткачей, д. 43", 11)
];

const deliveriesContainer = document.getElementById('deliveries-container');

for (let i = 0; i < deliveryArr.length; i++) {
  const delivery = deliveryArr[i];
  const card = delivery.createCard();
  deliveriesContainer.appendChild(card);
}