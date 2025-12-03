import { showWarehousePage } from './warehouse.js';
import { showAddPage } from './add-item.js';

const content = document.getElementById('content');
const loader = document.getElementById('loader');

function goToPage(pageFunction) {
    loader.classList.remove('hidden');
    content.classList.add('hidden');
    
    pageFunction();
    
    setTimeout(() => {
        pageFunction();
        loader.classList.add('hidden');
        content.classList.remove('hidden');
    }, 10);
}

window.showWarehousePage = () => goToPage(showWarehousePage);
window.showAddPage = () => goToPage(showAddPage);

showWarehousePage();