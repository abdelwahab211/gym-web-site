import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

const data = [
  { name: "Premium", value: 340, color: "hsl(173, 80%, 26%)" },
  { name: "Standard", value: 520, color: "hsl(25, 95%, 53%)" },
  { name: "Basic", value: 280, color: "hsl(222, 47%, 11%)" },
];

export function MembershipChart() {
  return (
    <div className="bg-card rounded-xl border border-border p-5 shadow-sm animate-fade-in">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-foreground">Membership Distribution</h3>
        <p className="text-sm text-muted-foreground">Active plans breakdown</p>
      </div>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={4}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                background: 'hsl(0, 0%, 100%)',
                border: '1px solid hsl(214, 32%, 91%)',
                borderRadius: '8px',
                boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
              }}
              formatter={(value: number) => [value, 'Members']}
            />
            <Legend
              verticalAlign="bottom"
              height={36}
              formatter={(value) => <span className="text-sm text-muted-foreground">{value}</span>}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
