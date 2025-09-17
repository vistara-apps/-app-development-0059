import { useApp } from '../context/AppContext'
import DashboardCard from '../components/DashboardCard'
import { 
  Building, 
  Users, 
  DollarSign, 
  AlertTriangle,
  TrendingUp,
  Calendar,
  Wrench,
  MessageSquare
} from 'lucide-react'

const Dashboard = () => {
  const { properties, tenants, maintenanceTickets } = useApp()

  const totalUnits = properties.reduce((sum, property) => sum + property.unitCount, 0)
  const occupiedUnits = properties.reduce((sum, property) => 
    sum + property.units.filter(unit => unit.status === 'occupied').length, 0
  )
  const occupancyRate = totalUnits > 0 ? Math.round((occupiedUnits / totalUnits) * 100) : 0
  const totalRent = properties.reduce((sum, property) => 
    sum + property.units.filter(unit => unit.status === 'occupied')
      .reduce((unitSum, unit) => unitSum + unit.rentAmount, 0), 0
  )

  const openTickets = maintenanceTickets.filter(ticket => ticket.status === 'open').length
  const highPriorityTickets = maintenanceTickets.filter(ticket => ticket.priority === 'high').length

  const recentActivity = [
    { type: 'rent', message: 'Rent payment received from John Smith', time: '2 hours ago' },
    { type: 'maintenance', message: 'New maintenance request: Leaky faucet', time: '4 hours ago' },
    { type: 'lease', message: 'Lease renewal signed for Unit 102', time: '1 day ago' },
    { type: 'tenant', message: 'New tenant inquiry for Pine Avenue property', time: '2 days ago' },
  ]

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div className="card bg-gradient-to-r from-primary to-accent text-white">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">Welcome back, Property Manager!</h1>
            <p className="text-lg opacity-90">
              You're managing {properties.length} properties with {totalUnits} total units
            </p>
          </div>
          <div className="mt-4 lg:mt-0 flex space-x-4">
            <button className="bg-white bg-opacity-20 hover:bg-opacity-30 text-white px-4 py-2 rounded-md font-medium transition-all">
              <MessageSquare className="h-4 w-4 inline mr-2" />
              AI Assistant
            </button>
            <button className="bg-white text-primary px-4 py-2 rounded-md font-medium hover:bg-gray-50 transition-colors">
              Add Property
            </button>
          </div>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardCard
          title="Total Properties"
          value={properties.length}
          icon={Building}
          trend="+2 this month"
          trendUp={true}
        />
        <DashboardCard
          title="Occupancy Rate"
          value={`${occupancyRate}%`}
          icon={Users}
          trend="+5% from last month"
          trendUp={true}
        />
        <DashboardCard
          title="Monthly Revenue"
          value={`$${totalRent.toLocaleString()}`}
          icon={DollarSign}
          trend="+12% from last month"
          trendUp={true}
        />
        <DashboardCard
          title="Open Tickets"
          value={openTickets}
          icon={Wrench}
          trend={`${highPriorityTickets} high priority`}
          trendUp={false}
        />
      </div>

      {/* Charts and Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Chart */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-text-primary">Revenue Trend</h3>
            <TrendingUp className="h-5 w-5 text-accent" />
          </div>
          <div className="h-64 bg-gray-50 rounded-md flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="h-8 w-8 text-white" />
              </div>
              <p className="text-text-secondary">Revenue chart visualization</p>
              <p className="text-sm text-text-secondary mt-1">Would integrate with charting library</p>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-text-primary">Recent Activity</h3>
            <Calendar className="h-5 w-5 text-accent" />
          </div>
          <div className="space-y-4">
            {recentActivity.map((activity, index) => (
              <div key={index} className="flex items-start space-x-3 pb-3 border-b border-gray-100 last:border-b-0">
                <div className={`w-2 h-2 rounded-full mt-2 ${
                  activity.type === 'rent' ? 'bg-accent' :
                  activity.type === 'maintenance' ? 'bg-red-500' :
                  activity.type === 'lease' ? 'bg-primary' : 'bg-gray-400'
                }`} />
                <div className="flex-1">
                  <p className="text-sm text-text-primary">{activity.message}</p>
                  <p className="text-xs text-text-secondary">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <h3 className="text-lg font-semibold text-text-primary mb-4">Quick Actions</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <button className="p-4 text-center border border-gray-200 rounded-md hover:bg-gray-50 transition-colors">
            <Building className="h-8 w-8 text-primary mx-auto mb-2" />
            <span className="text-sm font-medium">Add Property</span>
          </button>
          <button className="p-4 text-center border border-gray-200 rounded-md hover:bg-gray-50 transition-colors">
            <Users className="h-8 w-8 text-primary mx-auto mb-2" />
            <span className="text-sm font-medium">Add Tenant</span>
          </button>
          <button className="p-4 text-center border border-gray-200 rounded-md hover:bg-gray-50 transition-colors">
            <AlertTriangle className="h-8 w-8 text-primary mx-auto mb-2" />
            <span className="text-sm font-medium">Create Ticket</span>
          </button>
          <button className="p-4 text-center border border-gray-200 rounded-md hover:bg-gray-50 transition-colors">
            <MessageSquare className="h-8 w-8 text-primary mx-auto mb-2" />
            <span className="text-sm font-medium">AI Chat</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default Dashboard