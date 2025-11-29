# Sales Analytics Dashboard

A modern, interactive sales analytics dashboard built with Next.js 15, TypeScript, and Tailwind CSS. This project demonstrates atomic design principles and features comprehensive data visualization capabilities.

## 🚀 Features

- **Multi-Year Sales Data**: View sales data for 2022, 2023, and 2024
- **Interactive Charts**: Switch between Bar, Line, and Pie charts using Recharts
- **Custom Filters**: Filter sales data by threshold amount
- **Real-time Statistics**: View total sales, average monthly sales, and data insights
- **Responsive Design**: Fully responsive layout that works on all devices
- **Atomic Design Structure**: Organized component architecture following atomic design principles

## 🏗️ Project Structure

This project follows **Atomic Design Principles**, organizing components into three main categories:

```
components/
├── atoms/           # Basic building blocks (Button, Input, Card)
├── molecules/       # Simple component groups (FilterInput, ChartTypeSelector)
└── organisms/       # Complex UI components (Charts, YearSelector)

app/
├── dashboard/       # Main dashboard page
├── layout.tsx       # Root layout
└── page.tsx         # Home page

lib/
└── data/
    └── mockSalesData.ts  # Mock sales data for 2022, 2023, 2024
```

## 📦 Technologies Used

- **Next.js 15**: React framework with App Router
- **TypeScript**: Type-safe JavaScript
- **Tailwind CSS**: Utility-first CSS framework
- **Recharts**: Composable charting library built on React components
- **React 19**: Latest React features

## 🛠️ Setup Instructions

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd struct_principle
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

5. **Access the Dashboard**
   Click "Go to Dashboard" or navigate to [http://localhost:3000/dashboard](http://localhost:3000/dashboard)

## 📊 What This Project Does

### Component Architecture (Atomic Design)

1. **Atoms** (`components/atoms/`)
   - `Button.tsx`: Reusable button component with variants
   - `Input.tsx`: Form input component
   - `Card.tsx`: Container component for content sections

2. **Molecules** (`components/molecules/`)
   - `FilterInput.tsx`: Sales threshold filter input
   - `ChartTypeSelector.tsx`: Chart type selection buttons

3. **Organisms** (`components/organisms/`)
   - `BarChart.tsx`: Bar chart visualization
   - `LineChart.tsx`: Line chart visualization
   - `PieChart.tsx`: Pie chart visualization
   - `SalesChart.tsx`: Chart wrapper that switches between chart types
   - `YearSelector.tsx`: Year selection component

### Data Structure

The project includes mock sales data for three years:
- **2022**: Base year with realistic seasonal patterns
- **2023**: 15% growth from 2022
- **2024**: 25% growth from 2022

Data includes:
- Monthly sales figures
- Seasonal adjustments (Q4 boost, Q1 dip)
- Random variations for realism

### Dashboard Features

1. **Year Selection**: Switch between 2022, 2023, and 2024 data
2. **Chart Type Switching**: Toggle between Bar, Line, and Pie charts
3. **Sales Threshold Filter**: Filter months by minimum sales amount
4. **Statistics Cards**: 
   - Total sales for selected year
   - Average monthly sales
   - Number of months displayed
5. **Data Table**: Detailed monthly breakdown with status indicators

## 🎨 Enhancements Implemented

✅ **Custom Filter Input**: Users can set their own sales threshold to filter data
✅ **Multiple Chart Types**: Switch between bar, line, and pie charts using Recharts
✅ **API Integration Ready**: The structure supports easy integration with real APIs

## 🔄 Future Enhancements

- **API Integration**: Replace mock data with real API calls
- **Export Functionality**: Export charts and data as PDF/CSV
- **Date Range Selection**: Filter by custom date ranges
- **Comparison Mode**: Compare multiple years side-by-side
- **Dark Mode**: Add dark theme support

## 📝 Available Scripts

- `npm run dev`: Start development server
- `npm run build`: Build for production
- `npm run start`: Start production server
- `npm run lint`: Run ESLint

## 🧪 Testing

To test the application:

1. Start the development server
2. Navigate to the dashboard
3. Try different chart types
4. Adjust the sales threshold filter
5. Switch between different years
6. Verify that data updates correctly

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 👨‍💻 Author

Built with ❤️ using Next.js 15 and modern web technologies.

---

**Note**: This project uses mock data. For production use, integrate with a real data source or API.
