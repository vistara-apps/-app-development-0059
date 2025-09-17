import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { FileText, Calendar, DollarSign, AlertTriangle, Plus, Search, Download } from 'lucide-react'
import DataTable from '../components/DataTable'

const Leases = () => {
  const { tenants, properties } = useApp()
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState('all')

  // Create lease data from tenants
  const leases = tenants.map(tenant => {
    const property = properties.find(p => p.units?.some(u => u.unitId === tenant.unitId))
    const unit = property?.units?.find(u => u.unitId === tenant.unitId)
    
    const endDate = new Date(tenant.leaseEnd)
    const today = new Date()
    const daysUntilEnd = Math.ceil((endDate - today) / (1000 * 60 * 60 * 24))
    
    let status = 'active'
    if (daysUntilEnd <= 0) status = 'expired'
    else if (daysUntilEnd <= 60) status = 'expiring'

    return {
      leaseId: tenant.tenantId,
      tenantName: tenant.name,
      tenantEmail: tenant.email,
      propertyAddress: property?.address || 'Unknown',
      unitNumber: unit?.unitNumber || 'N/A',
      rentAmount: unit?.rentAmount || 0,
      startDate: '2023-01-01', // Mock data
      endDate: tenant.leaseEnd,
      status,
      daysUntilEnd
    }
  })

  const filteredLeases = leases.filter(lease => {
    const matchesSearch = lease.tenantName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         lease.propertyAddress.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = statusFilter === 'all' || lease.status === statusFilter
    
    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-50'
      case 'expiring': return 'text-yellow-600 bg-yellow-50'
      case 'expired': return 'text-red-600 bg-red-50'
      default: return 'text-gray-600 bg-gray-50'
    }
  }

  const columns = [
    {
      header: 'Tenant',
      accessor: 'tenantName',
      render: (lease) => (
        <div>
          <div className="font-medium text-text-primary">{lease.tenantName}</div>
          <div className="text-sm text-text-secondary">{lease.tenantEmail}</div>
        </div>
      )
    },
    {
      header: 'Property & Unit',
      accessor: 'property',
      render: (lease) => (
        <div>
          <div className="font-medium text-text-primary">{lease.propertyAddress}</div>
          <div className="text-sm text-text-secondary">Unit {lease.unitNumber}</div>
        </div>
      )
    },
    {
      header: 'Rent Amount',
      accessor: 'rentAmount',
      render: (lease) => (
        <div className="font-medium text-text-primary">${lease.rentAmount.toLocaleString()}/month</div>
      )
    },
    {
      header: 'Lease Period',
      accessor: 'period',
      render: (lease) => (
        <div>
          <div className="text-text-primary">{lease.startDate}</div>
          <div className="text-sm text-text-secondary">to {lease.endDate}</div>
        </div>
      )
    },
    {
      header: 'Status',
      accessor: 'status',
      render: (lease) => (
        <div>
          <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(lease.status)}`}>
            {lease.status.charAt(0).toUpperCase() + lease.status.slice(1)}
          </span>
          {lease.status === 'expiring' && (
            <div className="text-xs text-yellow-600 mt-1">
              {lease.daysUntilEnd} days left
            </div>
          )}
        </div>
      )
    },
    {
      header: 'Actions',
      accessor: 'actions',
      render: (lease) => (
        <div className="flex space-x-2">
          <button className="p-1 text-text-secondary hover:text-primary" title="Download Lease">
            <Download className="h-4 w-4" />
          </button>
          <button className="p-1 text-text-secondary hover:text-primary" title="View Details">
            <FileText className="h-4 w-4" />
          </button>
        </div>
      )
    }
  ]

  const stats = {
    total: leases.length,
    active: leases.filter(l => l.status === 'active').length,
    expiring: leases.filter(l => l.status === 'expiring').length,
    expired: leases.filter(l => l.status === 'expired').length
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Lease Management</h1>
          <p className="text-text-secondary">Manage lease agreements and renewals</p>
        </div>
        <button className="btn-primary flex items-center space-x-2">
          <Plus className="h-4 w-4" />
          <span>Create Lease</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-secondary">Total Leases</p>
              <p className="text-2xl font-bold text-text-primary">{stats.total}</p>
            </div>
            <FileText className="h-8 w-8 text-primary" />
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-secondary">Active</p>
              <p className="text-2xl font-bold text-green-600">{stats.active}</p>
            </div>
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
              <div className="w-3 h-3 bg-green-600 rounded-full"></div>
            </div>
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-secondary">Expiring Soon</p>
              <p className="text-2xl font-bold text-yellow-600">{stats.expiring}</p>
            </div>
            <AlertTriangle className="h-8 w-8 text-yellow-600" />
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-secondary">Revenue/Month</p>
              <p className="text-2xl font-bold text-accent">
                ${leases.filter(l => l.status === 'active').reduce((sum, l) => sum + l.rentAmount, 0).toLocaleString()}
              </p>
            </div>
            <DollarSign className="h-8 w-8 text-accent" />
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="card">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-text-secondary" />
            <input
              type="text"
              placeholder="Search leases by tenant or property..."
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
              <option value="active">Active</option>
              <option value="expiring">Expiring Soon</option>
              <option value="expired">Expired</option>
            </select>
          </div>
        </div>
      </div>

      {/* Lease Renewal Alerts */}
      {stats.expiring > 0 && (
        <div className="card bg-yellow-50 border-yellow-200">
          <div className="flex items-start space-x-3">
            <AlertTriangle className="h-6 w-6 text-yellow-600 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-medium text-yellow-800">Lease Renewals Required</h3>
              <p className="text-yellow-700 text-sm mt-1">
                {stats.expiring} lease(s) are expiring within the next 60 days. Consider sending renewal notices.
              </p>
              <button className="mt-3 bg-yellow-600 text-white px-4 py-2 rounded-md text-sm hover:bg-yellow-700 transition-colors">
                Send Renewal Notices
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Leases Table */}
      <div className="card">
        <DataTable 
          data={filteredLeases} 
          columns={columns}
          emptyMessage="No leases found"
        />
      </div>

      {/* Digital Lease Features */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card text-center">
          <FileText className="h-12 w-12 text-primary mx-auto mb-4" />
          <h3 className="font-semibold text-text-primary mb-2">Digital Signing</h3>
          <p className="text-sm text-text-secondary">Secure electronic signatures for all lease agreements</p>
        </div>
        <div className="card text-center">
          <Calendar className="h-12 w-12 text-accent mx-auto mb-4" />
          <h3 className="font-semibold text-text-primary mb-2">Auto Renewals</h3>
          <p className="text-sm text-text-secondary">Automated renewal reminders and processing</p>
        </div>
        <div className="card text-center">
          <Download className="h-12 w-12 text-primary mx-auto mb-4" />
          <h3 className="font-semibold text-text-primary mb-2">Document Storage</h3>
          <p className="text-sm text-text-secondary">Secure cloud storage for all lease documents</p>
        </div>
      </div>
    </div>
  )
}

export default Leases