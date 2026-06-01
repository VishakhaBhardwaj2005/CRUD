const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());

// Sample data structure
let stockRegister = [
    { carId: 1, carName: "Civic", price: 25000, quantity: 10 },
    { carId: 2, carName: "Model 3", price: 45000, quantity: 5 },
    { carId: 3, carName: "Civic", price: 28000, quantity: 2 } // Example of duplicate name, different trim
];

// --- CRUD OPERATIONS ---

// READ: Get all cars
app.get('/cars', (req, res) => {
    res.json(stockRegister);
});

// CREATE: Add a new car
app.post('/cars', (req, res) => {
    const newCar = req.body;
    stockRegister.push(newCar);
    res.status(201).json({ message: "Car added to stock", car: newCar });
});

// UPDATE: Update car details by carId
app.put('/cars/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = stockRegister.findIndex(c => c.carId === id);
    
    if (index !== -1) {
        stockRegister[index] = { ...stockRegister[index], ...req.body };
        res.json({ message: "Car updated", car: stockRegister[index] });
    } else {
        res.status(404).json({ message: "Car not found" });
    }
});

// DELETE: Remove a car from stock
app.delete('/cars/:id', (req, res) => {
    const id = parseInt(req.params.id);
    stockRegister = stockRegister.filter(c => c.carId !== id);
    res.json({ message: `Car with ID ${id} deleted` });
});

// --- SPECIAL ROUTE ---

// TOTAL: Get total quantity of a specific car name
app.get('/total/:name', (req, res) => {
    const name = req.params.name.toLowerCase();
    
    const totalQuantity = stockRegister
        .filter(c => c.carName.toLowerCase() === name)
        .reduce((sum, current) => sum + (current.quantity || 0), 0);

    res.json({ 
        carName: req.params.name, 
        totalQuantity: totalQuantity 
    });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});