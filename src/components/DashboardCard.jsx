import { TrendingUp, TrendingDown } from 'lucide-react'

const DashboardCard = ({ title, value, icon: Icon, trend, trendUp }) => {
  return (
    <div className="card">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-text-secondary">{title}</p>
          <p className="text-2xl font-bold text-text-primary mt-1">{value}</p>
        </div>
        <div className="p-2 bg-primary bg-opacity-10 rounded-md">
          <Icon className="h-6 w-6 text-primary" />
        </div>
      </div>
      {trend && (
        <div className="mt-4 flex items-center">
          {trendUp ? (
            <TrendingUp className="h-4 w-4 text-accent mr-1" />
          ) : (
            <TrendingDown className="h-4 w-4 text-red-500 mr-1" />
          )}
          <span className={`text-sm ${trendUp ? 'text-accent' : 'text-red-500'}`}>
            {trend}
          </span>
        </div>
      )}
    </div>
  )
}

export default DashboardCard