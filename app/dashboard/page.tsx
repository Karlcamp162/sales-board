'use client';

import React, { useState, useMemo } from 'react';
import { Card } from '@/components/atoms/Card';
import { FilterInput } from '@/components/molecules/FilterInput';
import { ChartTypeSelector, ChartType } from '@/components/molecules/ChartTypeSelector';
import { SalesChart } from '@/components/organisms/SalesChart';
import { YearSelector } from '@/components/organisms/YearSelector';
import { allSalesData, getSalesByYear } from '@/lib/data/mockSalesData';

export default function DashboardPage() {
  const [selectedYear, setSelectedYear] = useState<number>(2024);
  const [chartType, setChartType] = useState<ChartType>('bar');
  const [threshold, setThreshold] = useState<number>(0);

  const availableYears = allSalesData.map(data => data.year);
  const currentYearData = useMemo(() => {
    const yearData = getSalesByYear(selectedYear);
    return yearData?.data || [];
  }, [selectedYear]);

  const filteredData = useMemo(() => {
    return currentYearData.filter(item => item.sales >= threshold);
  }, [currentYearData, threshold]);

  const totalSales = useMemo(() => {
    return filteredData.reduce((sum, item) => sum + item.sales, 0);
  }, [filteredData]);

  const averageSales = useMemo(() => {
    return filteredData.length > 0 
      ? Math.round(totalSales / filteredData.length)
      : 0;
  }, [filteredData.length, totalSales]);

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Sales Dashboard
          </h1>
          <p className="text-gray-600">
            Analyze sales performance across different years and visualize data with interactive charts
          </p>
        </div>

        {/* Controls Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <Card title="Year Selection">
            <YearSelector
              selectedYear={selectedYear}
              availableYears={availableYears}
              onYearChange={setSelectedYear}
            />
          </Card>

          <Card title="Chart Type">
            <ChartTypeSelector
              selectedType={chartType}
              onTypeChange={setChartType}
            />
          </Card>

          <Card title="Filters">
            <FilterInput
              threshold={threshold}
              onThresholdChange={setThreshold}
            />
          </Card>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <Card>
            <div className="text-sm text-gray-600 mb-1">Total Sales ({selectedYear})</div>
            <div className="text-3xl font-bold text-blue-600">
              ${totalSales.toLocaleString()}
            </div>
          </Card>
          <Card>
            <div className="text-sm text-gray-600 mb-1">Average Monthly Sales</div>
            <div className="text-3xl font-bold text-green-600">
              ${averageSales.toLocaleString()}
            </div>
          </Card>
          <Card>
            <div className="text-sm text-gray-600 mb-1">Months Displayed</div>
            <div className="text-3xl font-bold text-purple-600">
              {filteredData.length}
            </div>
          </Card>
        </div>

        {/* Chart Section */}
        <Card title={`Sales Data for ${selectedYear}`}>
          <SalesChart
            data={currentYearData}
            chartType={chartType}
            threshold={threshold}
          />
        </Card>

        {/* Data Table */}
        <Card title="Monthly Breakdown" className="mt-6">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Month
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Sales
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredData.map((item, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                      {item.month}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      ${item.sales.toLocaleString()}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        item.sales >= averageSales
                          ? 'bg-green-100 text-green-800'
                          : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {item.sales >= averageSales ? 'Above Average' : 'Below Average'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
}

