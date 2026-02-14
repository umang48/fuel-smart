import React, { useState, useEffect } from 'react';
import { IndianRupee, Fuel } from 'lucide-react';
import { INDIAN_VEHICLES, TRAFFIC_FACTORS, FUEL_PRICES } from '../data/vehicles';

const FuelInput = ({ onCalculate }) => {
    const [vehicleType, setVehicleType] = useState('BIKE');
    const [vehicleSubType, setVehicleSubType] = useState('scooter');
    const [distance, setDistance] = useState('');
    const [mileage, setMileage] = useState('');
    const [fuelPrice, setFuelPrice] = useState('');
    const [traffic, setTraffic] = useState('moderate');
    const [tripType, setTripType] = useState('one-way');

    // Load defaults when vehicle changes
    useEffect(() => {
        // Reset sub-type if it doesn't exist for the new type (though we handle this in the type click)
        const typeData = INDIAN_VEHICLES[vehicleType];
        const subTypeData = typeData[vehicleSubType] || Object.values(typeData)[0];

        // If current subtype isn't valid for new type, switch to first available
        if (!typeData[vehicleSubType]) {
            const firstKey = Object.keys(typeData)[0];
            setVehicleSubType(firstKey);
            // The effect will run again due to subtype change, or we can set values here
            // better to let the effect run again after state update
            return;
        }

        if (subTypeData) {
            setMileage(subTypeData.mileage);
            let type = subTypeData.fuel;
            // Simple logic to set price
            if (type === 'electric') type = 'electric';
            setFuelPrice(FUEL_PRICES[type] || 100);
        }
    }, [vehicleType, vehicleSubType]);

    const handleCalculate = (e) => {
        e.preventDefault();
        if (!distance || !mileage || !fuelPrice) return;

        const vehicleName = INDIAN_VEHICLES[vehicleType]?.[vehicleSubType]?.name || vehicleType;
        const trafficLabel = TRAFFIC_FACTORS[traffic]?.label || traffic;

        onCalculate({
            distance: parseFloat(distance),
            mileage: parseFloat(mileage),
            fuelPrice: parseFloat(fuelPrice),
            trafficFactor: TRAFFIC_FACTORS[traffic].factor,
            tripType,
            vehicle: vehicleName,
            trafficLabel: trafficLabel
        });
    };

    return (
        <form onSubmit={handleCalculate} className="card">
            <h3 className="text-xl font-bold mb-4 flex">
                <Fuel className="text-primary" size={24} style={{ marginRight: '8px' }} /> Trip Details
            </h3>

            {/* Vehicle Type Selector */}
            <div className="input-group">
                <label>Select Vehicle Type</label>
                <div className="grid grid-4 mb-2">
                    {Object.keys(INDIAN_VEHICLES).map((type) => (
                        <button
                            key={type}
                            type="button"
                            onClick={() => {
                                setVehicleType(type);
                                // Default to first subtype when switching type
                                setVehicleSubType(Object.keys(INDIAN_VEHICLES[type])[0]);
                            }}
                            className={`btn btn-secondary ${vehicleType === type ? 'active' : ''}`}
                            style={{ padding: '0.5rem', fontSize: '0.8rem' }}
                        >
                            {type}
                        </button>
                    ))}
                </div>
            </div>

            {/* Sub Type Selector */}
            <div className="input-group">
                <label>Vehicle Model (Preset)</label>
                <select
                    value={vehicleSubType}
                    onChange={(e) => setVehicleSubType(e.target.value)}
                >
                    {Object.entries(INDIAN_VEHICLES[vehicleType] || {}).map(([key, data]) => (
                        <option key={key} value={key}>
                            {data.name} (~{data.mileage} {data.fuel === 'electric' ? 'km/charge' : 'km/l'})
                        </option>
                    ))}
                </select>
            </div>

            <div className="grid grid-2">
                {/* Distance */}
                <div className="input-group">
                    <label>Distance (km)</label>
                    <input
                        type="number"
                        value={distance}
                        onChange={(e) => setDistance(e.target.value)}
                        placeholder="e.g. 15"
                        required
                    />
                </div>

                {/* Mileage Manual Override */}
                <div className="input-group">
                    <label>{vehicleType === 'EV' ? 'Range (km/chg)' : 'Mileage (km/l)'}</label>
                    <input
                        type="number"
                        value={mileage}
                        onChange={(e) => setMileage(e.target.value)}
                        placeholder="e.g. 45"
                    />
                </div>
            </div>

            <div className="grid grid-2">
                {/* Fuel Price */}
                <div className="input-group">
                    <label>Price ({vehicleType === 'EV' ? '₹/Unit' : '₹/L'})</label>
                    <div style={{ position: 'relative' }}>
                        <IndianRupee size={16} style={{ position: 'absolute', left: '10px', top: '14px', color: '#94a3b8' }} />
                        <input
                            type="number"
                            value={fuelPrice}
                            onChange={(e) => setFuelPrice(e.target.value)}
                            style={{ paddingLeft: '2rem' }}
                        />
                    </div>
                </div>

                {/* Traffic Condition */}
                <div className="input-group">
                    <label>Traffic</label>
                    <select
                        value={traffic}
                        onChange={(e) => setTraffic(e.target.value)}
                    >
                        {Object.entries(TRAFFIC_FACTORS).map(([key, data]) => (
                            <option key={key} value={key}>{data.label}</option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Trip Type Toggle */}
            <div className="input-group flex mb-4">
                <label className="flex" style={{ cursor: 'pointer', marginRight: '1rem' }}>
                    <input
                        type="radio"
                        name="tripType"
                        checked={tripType === 'one-way'}
                        onChange={() => setTripType('one-way')}
                        style={{ width: 'auto', marginRight: '0.5rem' }}
                    />
                    One Way
                </label>
                <label className="flex" style={{ cursor: 'pointer' }}>
                    <input
                        type="radio"
                        name="tripType"
                        checked={tripType === 'round-trip'}
                        onChange={() => setTripType('round-trip')}
                        style={{ width: 'auto', marginRight: '0.5rem' }}
                    />
                    Round Trip (x2)
                </label>
            </div>

            <button type="submit" className="btn btn-primary">
                Calculate Cost
            </button>
        </form>
    );
};

export default FuelInput;
