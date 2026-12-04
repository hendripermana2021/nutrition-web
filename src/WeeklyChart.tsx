import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

type WeeklyChartProps = {
  data: { day: string; minutes: number }[]
}

function WeeklyChart({ data }: WeeklyChartProps) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={{ top: 8, right: 4, left: 0, bottom: 0 }}>
        <CartesianGrid vertical={false} stroke="#f0ece8" strokeDasharray="4 5" />
        <XAxis axisLine={false} dataKey="day" tickLine={false} tick={{ fill: '#99928b', fontSize: 12 }} dy={10} />
        <YAxis domain={[0, 60]} hide />
        <Tooltip
          contentStyle={{ border: '1px solid #eee8e2', borderRadius: 12, fontSize: 12 }}
          cursor={{ fill: '#f8f5f1' }}
          formatter={(value) => [`${value} menit`, 'Belajar']}
        />
        <Bar dataKey="minutes" fill="#80947f" maxBarSize={35} radius={[7, 7, 3, 3]} />
      </BarChart>
    </ResponsiveContainer>
  )
}

export default WeeklyChart
