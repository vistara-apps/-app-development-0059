import { useState } from 'react'
import { X } from 'lucide-react'

const MaintenanceForm = ({ properties, onSubmit, onCancel, ticket = null }) => {
  const [formData, setFormData] = useState({
    propertyId: ticket?.propertyId || '',
    unitId: ticket?.unitId || '',
    description: ticket?.description || '',
    priority: ticket?.priority || 'medium',
    tenantName: ticket?.tenantName || '',
    status: ticket?.status || 'open'
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit({
      ...formData,
      propertyId: parseInt(formData.propertyId),
      unitId: parseInt(formData.unitId)
    })
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const selectedProperty = properties.find(p => p.propertyId === parseInt(formData.propertyId))
  const availableUnits = selectedProperty?.units || []

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-20 mx-auto p-5 border w-96 shadow-modal rounded-md bg-surface">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-medium text-text-primary">
            {ticket ? 'Edit Maintenance Ticket' : 'Create Maintenance Ticket'}
          </h3>
          <button onClick={onCancel} className="text-text-secondary hover:text-text-primary">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">
              Property
            </label>
            <select
              name="propertyId"
              required
              className="input"
              value={formData.propertyId}
              onChange={handleChange}
            >
              <option value="">Select a property</option>
              {properties.map(property => (
                <option key={property.propertyId} value={property.propertyId}>
                  {property.address}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">
              Unit
            </label>
            <select
              name="unitId"
              required
              className="input"
              value={formData.unitId}
              onChange={handleChange}
              disabled={!formData.propertyId}
            >
              <option value="">Select a unit</option>
              {availableUnits.map(unit => (
                <option key={unit.unitId} value={unit.unitId}>
                  Unit {unit.unitNumber}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">
              Description
            </label>
            <textarea
              name="description"
              required
              rows={3}
              className="input"
              value={formData.description}
              onChange={handleChange}
              placeholder="Describe the maintenance issue..."
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                Priority
              </label>
              <select
                name="priority"
                className="input"
                value={formData.priority}
                onChange={handleChange}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                Status
              </label>
              <select
                name="status"
                className="input"
                value={formData.status}
                onChange={handleChange}
              >
                <option value="open">Open</option>
                <option value="in-progress">In Progress</option>
                <option value="resolved">Resolved</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">
              Tenant Name
            </label>
            <input
              type="text"
              name="tenantName"
              required
              className="input"
              value={formData.tenantName}
              onChange={handleChange}
              placeholder="Tenant who reported the issue"
            />
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <button type="button" onClick={onCancel} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {ticket ? 'Update' : 'Create'} Ticket
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default MaintenanceForm