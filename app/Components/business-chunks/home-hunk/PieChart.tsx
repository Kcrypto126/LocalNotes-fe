import React from 'react';
import { 
    PieChart as RePieChart, 
    Pie, 
    Cell, 
    ResponsiveContainer, 
    Tooltip, 
    Legend 
} from 'recharts';

interface PieDataItem {
    name: string;
    value: number;
    [key: string]: any;
    fill: string;
}

interface PersonalityPieChartProps {
    data: PieDataItem[];
    showLegend?: boolean;
    height?: number;
}

const PersonalityPieChart = ({ 
    data, 
    showLegend = true,
    height = 256 
}: PersonalityPieChartProps) => {
    
    return (
        <div className="w-full" style={{ height: `${height}px` }}>
            <ResponsiveContainer width="100%" height="100%">
                <RePieChart>
                    <Pie
                        data={data}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={2}
                        dataKey="value"
                        // label={({ name, value }) => `${name}: ${(value * 100).toFixed(0)}%`}
                        labelLine={false}
                    >
                        {data.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.fill} />
                        ))}
                    </Pie>
                    <Tooltip 
                        formatter={(value: number, name: string) => [
                            value, 
                            name.charAt(0).toUpperCase() + name.slice(1)
                        ]}
                        labelFormatter={(label) => `Personality: ${label}`}
                        contentStyle={{ 
                            backgroundColor: 'white', 
                            border: '1px solid #e5e7eb',
                            borderRadius: '0.375rem',
                            boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1)'
                        }}
                    />
                    {showLegend && <Legend />}
                </RePieChart>
            </ResponsiveContainer>
        </div>
    );
};

export default PersonalityPieChart;