import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Users, Mail, Phone, Plus, Search, MessageSquare, FileText } from 'lucide-react'
import DataTable from '../components/DataTable'
import TenantForm from '../components/TenantForm'

const Tenants = () => {
  const { tenants, properties, addTenant } = useApp()
  const [showForm, setShowForm] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')

  const filteredTenants = tenants.filter(tenant =>
    tenant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    tenant.email.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const getUnitInfo = (unitId) => {
    for (const property of properties) {
      const unit = property.units?.find(u => u.unitId === unitId)
      if (unit) {
        return `${property.address} - Unit ${unit.unitNumber}`
      }
    }
    return 'N/A'
  }

  const columns = [
    {
      header: 'Tenant',
      accessor: 'name',
      render: (tenant) => (
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
            <span className="text-white font-medium text-sm">
              {tenant.name.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
          <div>
            <div className="font-medium text-text-primary">{tenant.name}</div>
            <div className="text-sm text-text-secondary flex items-center">
              <Mail className="h-3 w-3 mr-1" />
              {tenant.email}
            </div>
          </div>
        </div>
      )
    },
    {
      header: 'Contact',
      accessor: 'phone',
      render: (tenant) => (
        <div>
          <div className="flex items-center text-text-primary">
            <Phone className="h-4 w-4 mr-2" />
            {tenant.phone}
          </div>
          <div className="text-sm text-text-secondary mt-1">
            Language: {tenant.languagePreference}
          </div>
        </div>
      )
    },
    {
      header: 'Unit',
      accessor: 'unit',
      render: (tenant) => (
        <div className="text-text-primary font-medium">
          {getUnitInfo(tenant.unitId)}
        </div>
      )
    },
    {
      header: 'Lease End',
      accessor: 'leaseEnd',
      render: (tenant) => {
        const endDate = new Date(tenant.leaseEnd)
        const today = new Date()
        const daysUntilEnd = Math.ceil((endDate - today) / (1000 * 60 * 60 * 24))
        const isExpiring = daysUntilEnd <= 60 && daysUntilEnd > 0
        
        return (
          <div>
            <div className="text-text-primary font-medium">{tenant.leaseEnd}</div>
            {isExpiring && (
              <div className="text-sm text-yellow-600">Expires in {daysUntilEnd} days</div>
            )}
          </div>
        )
      }
    },
    {
      header: 'Actions',
      accessor: 'actions',
      render: (tenant) => (
        <div className="flex space-x-2">
          <button className="p-1 text-text-secondary hover:text-primary" title="Send Message">
            <MessageSquare className="h-4 w-4" />
          </button>
          <button className="p-1 text-text-secondary hover:text-primary" title="View Lease">
            <FileText className="h-4 w-4" />
          </button>
        </div>
      )
    }
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Tenants</h1>
          <p className="text-text-secondary">Manage your tenant relationships</p>
        </div>
        <button 
          onClick={() => setShowForm(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>Add Tenant</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-secondary">Total Tenants</p>
              <p className="text-2xl font-bold text-text-primary">{tenants.length}</p>
            </div>
            <Users className="h-8 w-8 text-primary" />
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-secondary">Lease Renewals</p>
              <p className="text-2xl font-bold text-text-primary">
                {tenants.filter(tenant => {
                  const daysUntilEnd = Math.ceil((new Date(tenant.leaseEnd) - new Date()) / (1000 * 60 * 60 * 24))
                  return daysUntilEnd <= 60 && daysUntilEnd > 0
                }).length}
              </p>
            </div>
            <FileText className="h-8 w-8 text-yellow-600" />
          </div>
        </div>
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-text-secondary">Multilingual</p>
              <p className="text-2xl font-bold text-text-primary">
                {tenants.filter(tenant => tenant.languagePreference !== 'English').length}
              </p>
            </div>
            <MessageSquare className="h-8 w-8 text-accent" />
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="card">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-text-secondary" />
          <input
            type="text"
            placeholder="Search tenants by name or email..."
            className="input pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Tenants Table */}
      <div className="card">
        <DataTable 
          data={filteredTenants} 
          columns={columns}
          emptyMessage="No tenants found"
        />
      </div>

      {/* Tenant Form Modal */}
      {showForm && (
        <TenantForm
          properties={properties}
          onSubmit={(tenant) => {
            addTenant(tenant)
            setShowForm(false)
          }}
          onCancel={() => setShowForm(false)}
        />
      )}
    </div>
  )
}

export default Tenants