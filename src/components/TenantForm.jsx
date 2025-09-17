import { useState } from 'react'
import { X } from 'lucide-react'

const TenantForm = ({ properties, onSubmit, onCancel, tenant = null }) => {
  const [formData, setFormData] = useState({
    name: tenant?.name || '',
    email: tenant?.email || '',
    phone: tenant?.phone || '',
    languagePreference: tenant?.languagePreference || 'English',
    unitId: tenant?.unitId || '',
    leaseEnd: tenant?.leaseEnd || ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit({
      ...formData,
      unitId: parseInt(formData.unitId)
    })
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const availableUnits = properties.flatMap(property => 
    property.units?.filter(unit => unit.status === 'vacant').map(unit => ({
      unitId: unit.unitId,
      label: `${property.address} - Unit ${unit.unitNumber}`
    })) || []
  )

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-20 mx-auto p-5 border w-96 shadow-modal rounded-md bg-surface">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-medium text-text-primary">
            {tenant ? 'Edit Tenant' : 'Add New Tenant'}
          </h3>
          <button onClick={onCancel} className="text-text-secondary hover:text-text-primary">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">
              Full Name
            </label>
            <input
              type="text"
              name="name"
              required
              className="input"
              value={formData.name}
              onChange={handleChange}
              placeholder="John Smith"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">
              Email
            </label>
            <input
              type="email"
              name="email"
              required
              className="input"
              value={formData.email}
              onChange={handleChange}
              placeholder="john@example.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">
              Phone
            </label>
            <input
              type="tel"
              name="phone"
              required
              className="input"
              value={formData.phone}
              onChange={handleChange}
              placeholder="(555) 123-4567"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">
              Language Preference
            </label>
            <select
              name="languagePreference"
              className="input"
              value={formData.languagePreference}
              onChange={handleChange}
            >
              <option value="English">English</option>
              <option value="Spanish">Spanish</option>
              <option value="French">French</option>
              <option value="Chinese">Chinese</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">
              Unit Assignment
            </label>
            <select
              name="unitId"
              required
              className="input"
              value={formData.unitId}
              onChange={handleChange}
            >
              <option value="">Select a unit</option>
              {availableUnits.map(unit => (
                <option key={unit.unitId} value={unit.unitId}>
                  {unit.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">
              Lease End Date
            </label>
            <input
              type="date"
              name="leaseEnd"
              required
              className="input"
              value={formData.leaseEnd}
              onChange={handleChange}
            />
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <button type="button" onClick={onCancel} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {tenant ? 'Update' : 'Add'} Tenant
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default TenantForm