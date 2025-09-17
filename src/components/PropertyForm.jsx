import { useState } from 'react'
import { X } from 'lucide-react'

const PropertyForm = ({ onSubmit, onCancel, property = null }) => {
  const [formData, setFormData] = useState({
    address: property?.address || '',
    city: property?.city || '',
    state: property?.state || '',
    zipCode: property?.zipCode || '',
    unitCount: property?.unitCount || ''
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit({
      ...formData,
      unitCount: parseInt(formData.unitCount),
      units: []
    })
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  return (
    <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
      <div className="relative top-20 mx-auto p-5 border w-96 shadow-modal rounded-md bg-surface">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-medium text-text-primary">
            {property ? 'Edit Property' : 'Add New Property'}
          </h3>
          <button onClick={onCancel} className="text-text-secondary hover:text-text-primary">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-primary mb-1">
              Address
            </label>
            <input
              type="text"
              name="address"
              required
              className="input"
              value={formData.address}
              onChange={handleChange}
              placeholder="123 Main Street"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                City
              </label>
              <input
                type="text"
                name="city"
                required
                className="input"
                value={formData.city}
                onChange={handleChange}
                placeholder="San Francisco"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                State
              </label>
              <input
                type="text"
                name="state"
                required
                className="input"
                value={formData.state}
                onChange={handleChange}
                placeholder="CA"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                ZIP Code
              </label>
              <input
                type="text"
                name="zipCode"
                required
                className="input"
                value={formData.zipCode}
                onChange={handleChange}
                placeholder="94102"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-1">
                Unit Count
              </label>
              <input
                type="number"
                name="unitCount"
                required
                min="1"
                className="input"
                value={formData.unitCount}
                onChange={handleChange}
                placeholder="12"
              />
            </div>
          </div>

          <div className="flex justify-end space-x-3 pt-4">
            <button type="button" onClick={onCancel} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              {property ? 'Update' : 'Add'} Property
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default PropertyForm