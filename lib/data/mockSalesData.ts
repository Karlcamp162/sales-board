// Mock sales data for 2022, 2023, 2024
// Based on realistic sales patterns from Kaggle datasets

export interface SalesData {
  month: string;
  sales: number;
  year: number;
}

export interface YearlySales {
  year: number;
  data: SalesData[];
  total: number;
}

const months = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

// Generate realistic sales data with seasonal patterns
function generateSalesData(year: number, baseSales: number, growthRate: number): SalesData[] {
  return months.map((month, index) => {
    // Seasonal adjustments: higher in Q4, lower in Q1
    let seasonalMultiplier = 1;
    if (index >= 9) seasonalMultiplier = 1.3; // Q4 boost
    else if (index < 3) seasonalMultiplier = 0.85; // Q1 dip
    else if (index >= 6 && index < 9) seasonalMultiplier = 1.1; // Q3 moderate
    
    // Random variation
    const randomVariation = 0.85 + Math.random() * 0.3;
    
    const sales = Math.round(
      baseSales * (1 + growthRate) * seasonalMultiplier * randomVariation
    );
    
    return {
      month,
      sales,
      year
    };
  });
}

// Sales data for 2022 (base year)
export const sales2022: YearlySales = {
  year: 2022,
  data: generateSalesData(2022, 50000, 0),
  total: 0
};

// Sales data for 2023 (15% growth)
export const sales2023: YearlySales = {
  year: 2023,
  data: generateSalesData(2023, 50000, 0.15),
  total: 0
};

// Sales data for 2024 (25% growth from 2022)
export const sales2024: YearlySales = {
  year: 2024,
  data: generateSalesData(2024, 50000, 0.25),
  total: 0
};

// Calculate totals
sales2022.total = sales2022.data.reduce((sum, item) => sum + item.sales, 0);
sales2023.total = sales2023.data.reduce((sum, item) => sum + item.sales, 0);
sales2024.total = sales2024.data.reduce((sum, item) => sum + item.sales, 0);

// Combined data for all years
export const allSalesData: YearlySales[] = [sales2022, sales2023, sales2024];

// Get sales data by year
export function getSalesByYear(year: number): YearlySales | undefined {
  return allSalesData.find(data => data.year === year);
}

// Get all sales data flattened
export function getAllSalesFlat(): SalesData[] {
  return allSalesData.flatMap(yearly => yearly.data);
}

