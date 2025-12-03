import { getItems, deleteItem, saveItems } from './storage.js';

export function showWarehousePage() {
    const items = getItems();
    
    let html = `
        <div class="page-header">
            <h1>Склад</h1>
            <button class="btn-primary" id="addBtn">Добавить запись</button>
        </div>
    `;
    
    if (items.length === 0) {
        html += '<p>Склад пуст</p>';
    } else {
        html += `
            <table>
                <thead>
                    <tr>
                        <th data-sort="name">Название</th>
                        <th data-sort="shelf">Полка</th>
                        <th data-sort="weight">Вес</th>
                        <th data-sort="storageDate">Время хранения</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
        `;
        
        items.forEach(item => {
            html += `
                <tr>
                    <td>${item.name}</td>
                    <td>${item.shelf}</td>
                    <td>${item.weight}</td>
                    <td>${item.storageDate}</td>
                    <td><button class="btn-danger" data-id="${item.id}">Удалить</button></td>
                </tr>
            `;
        });
        
        html += '</tbody></table>';
    }
    
    const content = document.getElementById('content');
    content.innerHTML = html;
    
    document.getElementById('addBtn').addEventListener('click', () => {
        window.showAddPage();
    });
    
    content.querySelectorAll('.btn-danger').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.target.getAttribute('data-id');
            deleteItem(id);
            window.showWarehousePage();
        });
    });
    
    content.querySelectorAll('th[data-sort]').forEach(header => {
        header.addEventListener('click', () => {
            const field = header.getAttribute('data-sort');
            sortTable(field);
        });
    });
}

function sortTable(field) {
    const items = getItems();
    
    items.sort((a, b) => {
        const aValue = a[field];
        const bValue = b[field];
        
        if (field === 'weight') {
            return parseFloat(aValue) - parseFloat(bValue);
        }
        
        if (field === 'storageDate') {
            return new Date(aValue) - new Date(bValue);
        }
        
        return aValue.localeCompare(bValue);
    });
    
    saveItems(items);
    window.showWarehousePage();
}