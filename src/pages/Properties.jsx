import { useState } from 'react'
import { useApp } from '../context/AppContext'
import { Building, MapPin, Plus, Search, Edit, Eye } from 'lucide-react'
import DataTable from '../components/DataTable'
import PropertyForm from '../components/PropertyForm'

const Properties = () => {
  const { properties, addProperty } = useApp()
  const [showForm, setShowForm] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')

  const filteredProperties = properties.filter(property =>
    property.address.toLowerCase().includes(searchTerm.toLowerCase()) ||
    property.city.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const columns = [
    {
      header: 'Property',
      accessor: 'address',
      render: (property) => (
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-primary bg-opacity-10 rounded-md">
            <Building className="h-5 w-5 text-primary" />
          </div>
          <div>
            <div className="font-medium text-text-primary">{property.address}</div>
            <div className="text-sm text-text-secondary flex items-center">
              <MapPin className="h-3 w-3 mr-1" />
              {property.city}, {property.state} {property.zipCode}
            </div>
          </div>
        </div>
      )
    },
    {
      header: 'Units',
      accessor: 'unitCount',
      render: (property) => (
        <span className="text-text-primary font-medium">{property.unitCount}</span>
      )
    },
    {
      header: 'Occupancy',
      accessor: 'occupancy',
      render: (property) => {
        const occupied = property.units?.filter(unit => unit.status === 'occupied').length || 0
        const total = property.unitCount
        const rate = total > 0 ? Math.round((occupied / total) * 100) : 0
        return (
          <div>
            <span className="text-text-primary font-medium">{occupied}/{total}</span>
            <div className={`text-sm ${rate >= 80 ? 'text-accent' : rate >= 60 ? 'text-yellow-600' : 'text-red-500'}`}>
              {rate}% occupied
            </div>
          </div>
        )
      }
    },
    {
      header: 'Monthly Revenue',
      accessor: 'revenue',
      render: (property) => {
        const revenue = property.units?.filter(unit => unit.status === 'occupied')
          .reduce((sum, unit) => sum + unit.rentAmount, 0) || 0
        return (
          <span className="text-text-primary font-medium">${revenue.toLocaleString()}</span>
        )
      }
    },
    {
      header: 'Actions',
      accessor: 'actions',
      render: (property) => (
        <div className="flex space-x-2">
          <button className="p-1 text-text-secondary hover:text-primary">
            <Eye className="h-4 w-4" />
          </button>
          <button className="p-1 text-text-secondary hover:text-primary">
            <Edit className="h-4 w-4" />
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
          <h1 className="text-2xl font-bold text-text-primary">Properties</h1>
          <p className="text-text-secondary">Manage your property portfolio</p>
        </div>
        <button 
          onClick={() => setShowForm(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <Plus className="h-4 w-4" />
          <span>Add Property</span>
        </button>
      </div>

      {/* Search */}
      <div className="card">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-text-secondary" />
          <input
            type="text"
            placeholder="Search properties by address or city..."
            className="input pl-10"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* Properties Table */}
      <div className="card">
        <DataTable 
          data={filteredProperties} 
          columns={columns}
          emptyMessage="No properties found"
        />
      </div>

      {/* Property Form Modal */}
      {showForm && (
        <PropertyForm
          onSubmit={(property) => {
            addProperty(property)
            setShowForm(false)
          }}
          onCancel={() => setShowForm(false)}
        />
      )}
    </div>
  )
}

export default Properties