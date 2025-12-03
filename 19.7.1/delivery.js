export class Delivery {
    constructor(customerName, address, distance) {
        this._customerName = customerName;
        this._address = address;
        this._distance = distance;
        this._element = null;
    }

    get customerName() {
        return this._customerName;
    }

    get address() {
        return this._address;
    }

    get distance() {
        return this._distance;
    }

    set customerName(newName) {
        this._customerName = newName;
        this._updateCard();
    }

    set address(newAddress) {
        this._address = newAddress;
        this._updateCard();
    }

    set distance(newDistance) {
        this._distance = newDistance;
        this._updateCard();
    }

    createCard() {
        const card = document.createElement('div');
        card.className = 'delivery-card';
        
        card.innerHTML = `
            <div class="info-block">
                <span class="label">Имя</span>
                <span class="value customer-name">${this._customerName}</span>
            </div>
            <div class="info-block">
                <span class="label">Адрес</span>
                <span class="value address">${this._address}</span>
            </div>
            <div class="info-block">
                <span class="label">Расстояние</span>
                <span class="value distance">${this._distance} км</span>
            </div>
        `;
        
        this._element = card;
        return card;
    }

    _updateCard() {
        if (!this._element) return;
        
        const customerEl = this._element.querySelector('.customer');
        const addressEl = this._element.querySelector('.address');
        const distanceEl = this._element.querySelector('.distance');
        
        customerEl.textContent = this._customerName;
        addressEl.textContent = this._address;
        distanceEl.textContent = `${this._distance} км`;
    }
}