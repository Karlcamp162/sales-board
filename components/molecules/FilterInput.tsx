'use client';

import React from 'react';
import { Input } from '../atoms/Input';

interface FilterInputProps {
  threshold: number;
  onThresholdChange: (threshold: number) => void;
}

export const FilterInput: React.FC<FilterInputProps> = ({
  threshold,
  onThresholdChange,
}) => {
  const handleChange = (value: string) => {
    const numValue = parseInt(value, 10);
    if (!isNaN(numValue) && numValue >= 0) {
      onThresholdChange(numValue);
    } else if (value === '') {
      onThresholdChange(0);
    }
  };

  return (
    <Input
      label="Sales Threshold Filter"
      type="number"
      value={threshold}
      onChange={handleChange}
      placeholder="Enter minimum sales amount"
      className="w-full max-w-xs"
    />
  );
};

