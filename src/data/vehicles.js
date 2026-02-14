export const INDIAN_VEHICLES = {
    BIKE: {
        scooter: { name: 'Scooter (Activa/Jupiter)', mileage: 45, fuel: 'petrol' },
        commuter: { name: 'Commuter Bike (Splendor/HF)', mileage: 65, fuel: 'petrol' },
        sport: { name: 'Sports Bike (Pulsar/Apache)', mileage: 35, fuel: 'petrol' },
        premium: { name: 'Premium Bike (RE/KTM)', mileage: 25, fuel: 'petrol' }
    },
    CAR: {
        hatchback: { name: 'Hatchback (Swift/i10)', mileage: 18, fuel: 'petrol' },
        sedan: { name: 'Sedan (City/Verna)', mileage: 15, fuel: 'petrol' },
        suv: { name: 'Compact SUV (Creta/Nexon)', mileage: 14, fuel: 'diesel' },
        luxury: { name: 'Luxury (Fortuner/Endeavour)', mileage: 10, fuel: 'diesel' }
    },
    AUTO: {
        cng: { name: 'CNG Auto Rickshaw', mileage: 28, fuel: 'cng' },
        petrol: { name: 'Petrol Auto', mileage: 20, fuel: 'petrol' }
    },
    EV: {
        scooter: { name: 'EV Scooter (Ola/Ather)', mileage: 120, fuel: 'electric' }, // km per full charge
        car: { name: 'EV Car (Nexon/Tiago)', mileage: 300, fuel: 'electric' }
    }
};

export const TRAFFIC_FACTORS = {
    light: { label: 'Light Traffic (Highway)', factor: 1.1 }, // Mileage increases slightly
    moderate: { label: 'Moderate (City Normal)', factor: 1.0 }, // Standard mileage
    heavy: { label: 'Heavy (Bumper-to-Bumper)', factor: 0.75 } // Mileage drops significantly
};

export const FUEL_PRICES = {
    petrol: 102.5,
    diesel: 89.2,
    cng: 78.5,
    electric: 10 // Approx cost per unit/full charge equivalent logic needs adjustment but keep simple for now
};
