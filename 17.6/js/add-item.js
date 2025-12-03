import { addItem } from './storage.js';

export function showAddPage() {
    const html = `
        <div class="page-header center-header">
            <h1>Добавить запись</h1>
        </div>
        <form id="addForm">
            <div class="form-group">
                <input type="text" id="name" placeholder="Название" required>
            </div>
            <div class="form-group">
                <input type="text" id="shelf" placeholder="Полка" required>
            </div>
            <div class="form-group">
                <input type="number" id="weight" placeholder="Вес" step="0.01" required>
            </div>
            <div class="form-group">
                <input type="date" id="storageDate" required>
            </div>
            <button type="submit" class="btn-primary">Добавить запись</button>
        </form>
    `;
    
    const content = document.getElementById('content');
    content.innerHTML = html;
    
    
    document.getElementById('addForm').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const item = {
            name: document.getElementById('name').value,
            shelf: document.getElementById('shelf').value,
            weight: document.getElementById('weight').value,
            storageDate: document.getElementById('storageDate').value
        };
        
        addItem(item);
        window.showWarehousePage();
    });
}