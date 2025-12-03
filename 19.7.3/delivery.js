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
        
        const nameElement = this._element.querySelector('.customer-name');
        const addressElement = this._element.querySelector('.address');
        const distanceElement = this._element.querySelector('.distance');
        
        nameElement.textContent = this._customerName;
        addressElement.textContent = this._address;
        distanceElement.textContent = `${this._distance} км`;
    }
}


export class EditDelivery extends Delivery {
    constructor(customerName, address, distance, status = 'delivery') {
        super(customerName, address, distance);
        this._status = status;
    }

    static getTotalDistance(deliveries) {
        let total = 0;
        for (let i = 0; i < deliveries.length; i++) {
            if (deliveries[i].status !== 'canceled') {
                total += deliveries[i].distance;
            }
        }
        return total;
    }

    get status() {
        return this._status;
    }

    set status(newStatus) {
        this._status = newStatus;
        this._updateCardStatus();
        this._updateCard();
    }

    createCard() {
        const card = super.createCard();
        
        const editBtn = document.createElement('button');
        editBtn.className = 'edit-btn';
        editBtn.textContent = 'Изменить';
        
        editBtn.addEventListener('click', () => {
            this.showEditForm();
        });
        
        card.appendChild(editBtn);
        this._updateCardStatus();
        
        return card;
    }

    _updateCardStatus() {
        if (!this._element) return;
        
        const card = this._element;
        card.classList.remove('status-delivery', 'status-delivered', 'status-canceled');
        card.classList.add(`status-${this._status}`);
    }

    showEditForm() {
        const modalOverlay = document.createElement('div');
        modalOverlay.className = 'modal-overlay';
        
        const modalWindow = document.createElement('div');
        modalWindow.className = 'modal-window';
        
        modalWindow.innerHTML = `
            <button class="modal-close">x</button>
            <h3 class="modal-header">Изменить</h3>
            <form id="editForm">
                <div class="form-group">
                    <label for="editName">Имя:</label>
                    <input type="text" id="editName" class="form-input" value="${this._customerName}">
                </div>
                <div class="form-group">
                    <label for="editAddress">Адрес:</label>
                    <input type="text" id="editAddress" class="form-input" value="${this._address}">
                </div>
                <div class="form-group">
                    <label for="editDistance">Расстояние (км):</label>
                    <input type="number" id="editDistance" class="form-input" value="${this._distance}" min="1">
                </div>
                <div class="form-group">
                    <label for="editStatus">Статус:</label>
                    <select id="editStatus" class="form-input">
                        <option value="delivery" ${this._status === 'delivery' ? 'selected' : ''}>Доставляется</option>
                        <option value="delivered" ${this._status === 'delivered' ? 'selected' : ''}>Доставлен</option>
                        <option value="canceled" ${this._status === 'canceled' ? 'selected' : ''}>Отменен</option>
                    </select>
                </div>
                <button type="submit" class="btn-save">Сохранить</button>
            </form>
        `;
        
        modalOverlay.appendChild(modalWindow);
        document.body.appendChild(modalOverlay);
        
        const form = modalWindow.querySelector('#editForm');
        
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const nameInput = modalWindow.querySelector('#editName');
            const addressInput = modalWindow.querySelector('#editAddress');
            const distanceInput = modalWindow.querySelector('#editDistance');
            const statusSelect = modalWindow.querySelector('#editStatus');
            
            this.customerName = nameInput.value;
            this.address = addressInput.value;
            this.distance = parseInt(distanceInput.value);
            this.status = statusSelect.value;
            
            document.body.removeChild(modalOverlay);
        });
        
        const closeBtn = modalWindow.querySelector('.modal-close');
        closeBtn.addEventListener('click', () => {
            document.body.removeChild(modalOverlay);
        });
    }
}
