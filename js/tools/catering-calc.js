/**
 * Catering Quantity Calculator Logic
 * Handles: Portion estimation and beverage yield math
 */

document.addEventListener('DOMContentLoaded', () => {
    const guestsIn = document.getElementById('guests');
    const typeIn = document.getElementById('type');
    const hoursIn = document.getElementById('hours');

    const resApps = document.getElementById('res-apps');
    const resMains = document.getElementById('res-mains');
    const resDesserts = document.getElementById('res-desserts');

    const resWine = document.getElementById('res-wine');
    const resBeer = document.getElementById('res-beer');
    const resSpirits = document.getElementById('res-spirits');
    const resWater = document.getElementById('res-water');

    const calculate = () => {
        const guests = parseFloat(guestsIn.value) || 0;
        const type = typeIn.value;
        const hours = parseFloat(hoursIn.value) || 0;

        if (guests === 0) return;

        // 1. Food Logic
        let appsPerPerson = 4;
        let mainsPerPerson = 1;
        
        if (type === 'cocktail') {
            appsPerPerson = 5 + Math.max(0, (hours - 1) * 3);
            mainsPerPerson = 0.2; // Tiny bites
        } else if (type === 'brunch') {
            appsPerPerson = 3;
            mainsPerPerson = 0.8;
        } else if (type === 'party') {
            appsPerPerson = 6;
            mainsPerPerson = 0.4;
        }

        resApps.textContent = Math.round(guests * appsPerPerson).toLocaleString();
        resMains.textContent = (guests * mainsPerPerson).toFixed(1);
        resDesserts.textContent = Math.round(guests * 1.5).toLocaleString(); // 1.5 per person avg

        // 2. Beverage Logic (1 drink per person per hour + 1)
        const totalDrinks = guests * (hours + 1);
        
        // Typical Split: 40% Wine, 40% Beer, 20% Spirits
        const wineBottles = (totalDrinks * 0.4) / 5; // 5 glasses per 750ml
        const beerCans = totalDrinks * 0.4;
        const spiritBottles = (totalDrinks * 0.2) / 16; // 16 drinks per 750ml
        const waterServings = guests * (hours * 0.5); // 0.5 soft/water per hour per person

        resWine.textContent = Math.ceil(wineBottles);
        resBeer.textContent = Math.ceil(beerCans);
        resSpirits.textContent = Math.ceil(spiritBottles);
        resWater.textContent = Math.ceil(waterServings + (guests * 1)); // Base 1 plus hourly
    };

    // Listeners
    [guestsIn, typeIn, hoursIn].forEach(input => {
        input.addEventListener('input', calculate);
    });

    // Initial check
    calculate();
});
