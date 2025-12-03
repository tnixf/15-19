import { EditDelivery } from './delivery.js';

const deliveryArr = [
  new EditDelivery("Ольга", "ул. Вымыслов, д. 12", 8, "delivery"),
  new EditDelivery("Дмитрий", "ул. Задачная, д. 7", 3, "delivered"),
  new EditDelivery("Оля", "ул. Ткачей, д. 43", 11, "canceled")
];

const deliveriesContainer = document.getElementById('deliveries-container');

for (let i = 0; i < deliveryArr.length; i++) {
  const delivery = deliveryArr[i];
  const card = delivery.createCard();
  deliveriesContainer.appendChild(card);
}

const calculateBtn = document.getElementById('calculate-btn');
const resultContainer = document.getElementById('result-container');

calculateBtn.addEventListener('click', () => {
  const totalDistance = EditDelivery.getTotalDistance(deliveryArr);

  resultContainer.textContent = `Общее расстояние: ${totalDistance} км`;
});