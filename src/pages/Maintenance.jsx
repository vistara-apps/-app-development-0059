import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Wrench, AlertTriangle, Clock, CheckCircle, Plus, Search, Filter } from 'lucide-react'
import DataTable from '../components/DataTable'
import MaintenanceForm from '../components/MaintenanceForm'

const Maintenance = () => {
  const { maintenanceTickets, properties, addMaintenanceTicket, updateMaintenanceTicket } = useApp()
  const [showForm, setShowForm] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')
  const [priorityFilter, setPriorityFilter] = useState('all')

  const filteredTickets = maintenanceTickets.filter(ticket => {
    const matchesSearch = ticket.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         ticket.tenantName.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || ticket.status === statusFilter
    const matchesPriority = priorityFilter === 'all' || ticket.priority === priorityFilter
    
    return matchesSearch && matchesStatus && matchesPriority
  })

  const getPropertyAddress = (propertyId) => {
    const property = properties.find(p => p.propertyId === propertyId)
    return property?.address || 'Unknown Property'
  }

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-50'
      case 'medium': return 'text-yellow-600 bg-yellow-50'
      case 'low': return 'text-green-600 bg-green-50'
      default: return 'text-gray-600 bg-gray-50'
    }
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'open': return 'text-red-600 bg-red-50'
      case 'in-progress': return 'text-yellow-600 bg-yellow-50'
      case 'resolved': return 'text-green-600 bg-green-50'
      default: return 'text-gray-600 bg-gray-50'
    }
  }

  const columns = [
    {
      header: 'Ticket',
      accessor: 'description',
      render: (ticket) => (
        <div>
          <div className="font-medium text-text-primary">#{ticket.ticketId}</div>
          <div className="text-sm text-text-secondary">{ticket.description}</div>
          <div className="text-xs text-text-secondary mt-1">
            {getPropertyAddress(ticket.propertyId)} - Unit {ticket.unitId}
          </div>
        </div>
      )
    },
    {
      header: 'Priority',
      accessor: 'priority',
      render: (ticket) => (
        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getPriorityColor(ticket.priority)}`}>
          {ticket.priority.charAt(0).toUpperCase() + ticket.priority.slice(1)}
        </span>
      )
    },
    {
      header: 'Status',
      accessor: 'status',
      render: (ticket) => (
        <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(ticket.status)}`}>
          {ticket.status.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
        </span>
      )
    },
    {
      header: 'Tenant',
      accessor: 'tenantName',
      render: (ticket) => (
        <div className="text-text-primary font-medium">{ticket.tenantName}</div>
      )
    },
    {
      header: 'Created',
      accessor: 'createdAt',
      render: (ticket) => (
        <div className="text-text-primary">{new Date(ticket.createdAt).toLocaleDateString()}</div>
      )
    },
    {
      header: 'Actions',
      accessor: 'actions',
      render: (ticket) => (
        <div className="flex space-x-2">
          <select
            value={ticket.status}
            onChange={(e) => updateMaintenanceTicket(ticket.ticketId, { status: e.target.value })}
            className="text-xs border border-gray-300 rounded px-2 py-1"
          >
            <option value="open">Open</option>
            <option value="in-progress">In Progress</option>
            <option value="resolved">Resolved</option>
          </select>
        </div>
      )
    }
  ]

  const stats = {
    total: maintenanceTickets.length,
    open: maintenanceTickets.filter(t => t.status === 'open').length,
    inProgress: maintenanceTickets.filter(t => t.status === 'in-progress').length,
    highPriority: maintenanceTickets.filter(t => t.priority === 'high').length
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Maintenance</h1>
          <p className="text-text-secondary">Manage property maintenance and repairs</p>
        </div>
        <button 
          onClick={() => setShowForm(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>Create Ticket</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-secondary">Total Tickets</p>
              <p className="text-2xl font-bold text-text-primary">{stats.total}</p>
            </div>
            <Wrench className="h-8 w-8 text-primary" />
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-secondary">Open</p>
              <p className="text-2xl font-bold text-red-600">{stats.open}</p>
            </div>
            <AlertTriangle className="h-8 w-8 text-red-600" />
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-secondary">In Progress</p>
              <p className="text-2xl font-bold text-yellow-600">{stats.inProgress}</p>
            </div>
            <Clock className="h-8 w-8 text-yellow-600" />
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-secondary">High Priority</p>
              <p className="text-2xl font-bold text-red-600">{stats.highPriority}</p>
            </div>
            <AlertTriangle className="h-8 w-8 text-red-600" />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-text-secondary" />
            <input
              type="text"
              placeholder="Search tickets..."
              className="input pl-10"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <div>
            <select
              className="input"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Statuses</option>
              <option value="open">Open</option>
              <option value="in-progress">In Progress</option>
              <option value="resolved">Resolved</option>
            </select>
          </div>
          <div>
            <select
              className="input"
              value={priorityFilter}
              onChange={(e) => setPriorityFilter(e.target.value)}
            >
              <option value="all">All Priorities</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Tickets Table */}
      <div className="card">
        <DataTable 
          data={filteredTickets} 
          columns={columns}
          emptyMessage="No maintenance tickets found"
        />
      </div>

      {/* Maintenance Form Modal */}
      {showForm && (
        <MaintenanceForm
          properties={properties}
          onSubmit={(ticket) => {
            addMaintenanceTicket(ticket)
            setShowForm(false)
          }}
          onCancel={() => setShowForm(false)}
        />
      )}
    </div>
  )
}

export default Maintenance