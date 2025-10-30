// src/data/health-units-mock.ts

import { HealthUnit } from "@/types/health-units";
import { get_unidades } from "../services/maps";

// Lista base de todas as unidades com nome, endereço e coordenadas corretas de Marília, SP
const allUnitsData = await get_unidades();

// Dados de exemplo para medicamentos
const mockMedications = [
    { name: "Paracetamol", dosage: "500mg" },
    { name: "Dipirona", dosage: "500mg" },
    { name: "Ibuprofeno", dosage: "400mg" },
    { name: "Amoxicilina", dosage: "250mg" },
    { name: "Losartana", dosage: "50mg" },
    { name: "Sinvastatina", dosage: "20mg" },
    { name: "Metformina", dosage: "850mg" },
    { name: "Omeprazol", dosage: "20mg" },
];

// Status possíveis para as unidades
const statuses: Array<'healthy' | 'normal' | 'attention' | 'urgent'> = ['healthy', 'normal', 'attention', 'urgent'];

// Exporta a lista final de unidades com dados de exemplo gerados aleatoriamente
export const healthUnits: HealthUnit[] = allUnitsData.map((unit, index) => {
    const randomMedications = mockMedications
        .sort(() => Math.random() - 0.5)
        .slice(0, Math.floor(Math.random() * 10) + 5)
        .map((med, medIndex) => {
            const quantity = Math.floor(Math.random() * 500);
            const minStock = 50;
            const maxStock = 400;
            let status: 'healthy' | 'normal' | 'attention' | 'urgent' = 'healthy';
            
            if (quantity === 0) status = 'urgent';
            else if (quantity < minStock) status = 'attention';
            else if (quantity < minStock * 1.5) status = 'normal';

            return {
                id: `med-${index}-${medIndex}`,
                ...med,
                quantity,
                minStock,
                maxStock,
                status,
            };
        });

    let type: 'UBS' | 'UPA' | 'Hospital' | 'Clínica' | 'Farmácia' | 'USF' | 'Farmácia Popular' | 'UCAF' = 'UBS';
    if (unit.name.includes('UCAF')) type = 'UCAF';
    else if (unit.name.includes('UBS')) type = 'UBS';
    else if (unit.name.includes('USF')) type = 'USF';
    else if (unit.name.includes('UPA')) type = 'UPA';
    else if (unit.name.includes('Farmácia')) type = 'Farmácia';

    const isUCAF = unit.name.includes('UCAF');
    
    return {
        id: `unit-${unit.id}`,
        name: unit.name,
        address: unit.address,
        coordinates: [unit.lat, unit.lon],
        type,
        status: statuses[Math.floor(Math.random() * statuses.length)],
        workingHours: isUCAF ? '08:00 - 17:00' : '07:00 - 17:00',
        phone: isUCAF ? '(14) 3402-0712' : '(14) 3402-1234',
        manager: 'Dr. João Silva',
        services: ['Consultas', 'Vacinação', 'Curativos'],
        medications: randomMedications,
    };
});