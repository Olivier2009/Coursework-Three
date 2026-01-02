

// Part A: Higher Order Functions - Data Transformation 
// Coursework 3: KGL Analytics and Reporting System
// 1. Create an array of procurement record objects 
const procurementRecords = [
    {
        id: 101, 
        dealerName: 'Kato Paul', 
        produceType: 'Beans', 
        tonnageInkgs: 1500, // Meets min
        costInUgx: 825000,
        procurementDate: new Date('2025-12-01')
    },
    {
        id: 102, 
        dealerName: 'Alice N.', 
        produceType: 'Grain Maize', 
        tonnageInkgs: 800, 
        costInUgx: 384000,
        procurementDate: new Date('2025-12-02')
    },
    {
        id: 103, 
        dealerName: 'Kato Paul', 
        produceType: 'Cow peas', 
        tonnageInkgs: 1200, // Meets min
        costInUgx: 720000,
        procurementDate: new Date('2025-12-03')
    },
    {
        id: 104, 
        dealerName: 'James B.', 
        produceType: 'G-nuts', 
        tonnageInkgs: 2200, // Meets min
        costInUgx: 1584000,
        procurementDate: new Date('2025-12-04')
    },
    {
        id: 105, 
        dealerName: 'Alice N.', 
        produceType: 'Soybeans', 
        tonnageInkgs: 950, 
        costInUgx: 551000,
        procurementDate: new Date('2025-12-05')
    },
    {
        id: 106, 
        dealerName: 'John M.', 
        produceType: 'Beans', 
        tonnageInkgs: 1000, // Meets min
        costInUgx: 550000,
        procurementDate: new Date('2025-12-06')
    }
];

// 2. Use map() to add the calculated costPerkg property
const recordsWithCostPerKg = procurementRecords.map(record => {
    // Calculate costPerkg
    const costPerkg = record.costInUgx / record.tonnageInkgs; 
    
    // Return a new object with all original properties plus the new one
    return { 
        ...record, // Spread all original properties
        costPerkg: Math.round(costPerkg) // Add new property
    };
});

console.log("\nRecords with Calculated Cost Per Kg:", recordsWithCostPerKg);

// 3. Use filter() for minimum tonnage requirement
const validTonnageRecords = recordsWithCostPerKg.filter(record => {
    // Tonnage not less than 1000 (tonnageInkgs >= 1000) 
    return record.tonnageInkgs >= 1000; 
});

// Log the filtered array and its length 
console.log("\nRecords Meeting Minimum Tonnage (>= 1000kg):", validTonnageRecords);
console.log(`Number of Valid Tonnage Records: ${validTonnageRecords.length}`);


// 4. Use reduce() to calculate total tonnage and total cost 
const totals = procurementRecords.reduce((accumulator, record) => {
    // Total Tonnage 
    accumulator.totalTonnage += record.tonnageInkgs; 
    // Total Cost 
    accumulator.totalCost += record.costInUgx;
    return accumulator;
}, { totalTonnage: 0, totalCost: 0 }); // Initial accumulator object

// Log both totals
console.log(`\nTotal Tonnage Procured: ${totals.totalTonnage} kgs`);
console.log(`Total Cost (sum of costInUgx): ${totals.totalCost} UgX`);

// Part B: Sets for Unique Data Management
/**
 * Extracts and returns an array of unique dealer names from procurement record.
 * @param {Array<object>} records - The array of procurement records.
 * @returns {Array<string>} Array of unique dealer names.
 */
function getUniqueDealers(records) {
    // Use a Set to extract unique dealer names 
    const dealerSet = new Set(records.map(record => record.dealerName));
    
    // Convert Set back to an array and return it 
    return Array.from(dealerSet);
}

// Call the function and log the result 
const uniqueDealers = getUniqueDealers(procurementRecords);
console.log("\nUnique Dealer Names:", uniqueDealers);


// 6. Set for authorized roles
const authorizedRoles = new Set(['Manager', 'Director']);

/**
 * Checks if a user role is authorized for procurement using a Set. [cite: 141, 142]
 * @param {string} userRole - The role to check.
 * @returns {boolean} True if authorized, false otherwise. 
 */
function isAuthorizedForProcurement(userRole) {
    // Using the has() method to check for existence in the Set 
    return authorizedRoles.has(userRole);
}
// Testing the results
console.log(`Is 'Manager' authorized? ${isAuthorizedForProcurement('Manager')}`); // true
console.log(`Is 'Sales Agent' authorized? ${isAuthorizedForProcurement('Sales Agent')}`); // false
console.log(`Is 'Director' authorized? ${isAuthorizedForProcurement('Director')}`); // true

// 7. Creating  a Map for the price list 
const kglPriceList = new Map([
    ['Beans', 5500],
    ['Grain Maize', 4800], 
    ['Cow peas', 6000], 
    ['G-nuts', 7200], 
    ['Soybeans', 5800] 
]);


/**
 * Calculates the total sale amount for a given produce and tonnage. 
 * @param {string} produceName - The name of the produce. 
 * @param {number} tonnageInkgs - The tonnage in kgs.
 * @returns {number|string} Total sale amount or "Price not found".
 */
function calculateSaleTotal(produceName, tonnageInkgs) {
    // Retrieve the price per kg using Map's .get() method 
    const pricePerkg = kglPriceList.get(produceName);

    // If the price is undefined (produce not found), return an error string 
    if (pricePerkg === undefined) {
        return "Price not found";
    }

    // Otherwise, calculate and return the total sale amount 
    return pricePerkg * tonnageInkgs;
}

// Test cases 
console.log("\nSale Total (Beans 500kg):", calculateSaleTotal('Beans', 500)); // 275000
console.log("Sale Total (G-nuts 1000kg):", calculateSaleTotal('G-nuts', 1000)); // 7200000
console.log("Sale Total (Invalid Produce):", calculateSaleTotal('Green Peas', 500)); // Price not found