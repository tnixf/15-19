const STORAGE_KEY = 'warehouse-items';

export function getItems() {
    const items = localStorage.getItem(STORAGE_KEY);
    if (items) {
        return JSON.parse(items);
    }
    return [];
}

export function saveItems(items) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

export function addItem(item) {
    const items = getItems();
    item.id = Date.now().toString();
    items.push(item);
    saveItems(items);
}

export function deleteItem(id) {
    const items = getItems();
    const newItems = items.filter(item => item.id !== id);
    saveItems(newItems);
}