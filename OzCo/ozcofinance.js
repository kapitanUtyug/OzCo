document.addEventListener('DOMContentLoaded', () => {
    const financeTracker = document.getElementById('finance-tracker');
    const foodTracker = document.getElementById('food-tracker');
    const showFinanceButton = document.getElementById('show-finance');
    const showFoodButton = document.getElementById('show-food');

    // Элементы Food Tracker
    const foodForm = document.getElementById('food-cost-form');
    const entriesList = document.getElementById('food-entries-list');
    const totalCostSpan = document.getElementById('total-food-cost');
    const clearDataButton = document.getElementById('clear-food-data');

   
    
    function switchTracker(trackerToShow) {
        
        financeTracker.classList.remove('active');
        foodTracker.classList.remove('active');
        showFinanceButton.classList.remove('active');
        showFoodButton.classList.remove('active');

        
        if (trackerToShow === 'finance') {
            financeTracker.classList.add('active');
            showFinanceButton.classList.add('active');
        } else if (trackerToShow === 'food') {
            foodTracker.classList.add('active');
            showFoodButton.classList.add('active');
            // При переключении на Food Tracker обновляем данные
            renderFoodEntries(); 
        }
    }

    showFinanceButton.addEventListener('click', () => switchTracker('finance'));
    showFoodButton.addEventListener('click', () => switchTracker('food'));

    
    switchTracker('finance'); 


 

    function getFoodEntries() {
        const jsonString = localStorage.getItem('ozcofinance_food_entries');
        return jsonString ? JSON.parse(jsonString) : [];
    }

    // Сохранение данных в localStorage
    function saveFoodEntries(entries) {
        localStorage.setItem('ozcofinance_food_entries', JSON.stringify(entries));
    }

    // Отображение данных в таблице
    function renderFoodEntries() {
        const entries = getFoodEntries();
        entriesList.innerHTML = '';
        let totalCost = 0;

        entries.forEach(entry => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td class="mono">${entry.item}</td>
                <td class="mono bold">${parseFloat(entry.amount).toFixed(2)} $</td>
                <td class="mono">${entry.date}</td>
            `;
            entriesList.appendChild(row);
            totalCost += parseFloat(entry.amount);
        });

        totalCostSpan.textContent = totalCost.toFixed(2);
    }

   
    foodForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const item = document.getElementById('cost-item').value;
        const amount = parseFloat(document.getElementById('cost-amount').value);

        if (item && amount > 0) {
            const newEntry = {
                item: item,
                amount: amount,
                date: new Date().toLocaleDateString('ru-RU')
            };

            const entries = getFoodEntries();
            entries.push(newEntry);
            saveFoodEntries(entries);
            
           
            renderFoodEntries();
            foodForm.reset();
        }
    });

    
    clearDataButton.addEventListener('click', function() {
        if (confirm('Вы уверены, что хотите полностью очистить журнал затрат?')) {
            localStorage.removeItem('ozcofinance_food_entries');
            renderFoodEntries();
        }
    });


});