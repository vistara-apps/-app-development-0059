import { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  const [properties, setProperties] = useState([
    {
      propertyId: 1,
      address: '123 Oak Street',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94102',
      unitCount: 12,
      units: [
        { unitId: 1, unitNumber: '101', rentAmount: 2500, status: 'occupied' },
        { unitId: 2, unitNumber: '102', rentAmount: 2600, status: 'vacant' },
        { unitId: 3, unitNumber: '201', rentAmount: 2700, status: 'occupied' },
      ]
    },
    {
      propertyId: 2,
      address: '456 Pine Avenue',
      city: 'San Francisco',
      state: 'CA',
      zipCode: '94103',
      unitCount: 8,
      units: [
        { unitId: 4, unitNumber: '1A', rentAmount: 3000, status: 'occupied' },
        { unitId: 5, unitNumber: '1B', rentAmount: 3200, status: 'occupied' },
      ]
    }
  ])

  const [tenants, setTenants] = useState([
    {
      tenantId: 1,
      name: 'John Smith',
      email: 'john@email.com',
      phone: '(555) 123-4567',
      languagePreference: 'English',
      unitId: 1,
      leaseEnd: '2024-12-31'
    },
    {
      tenantId: 2,
      name: 'Maria Garcia',
      email: 'maria@email.com',
      phone: '(555) 987-6543',
      languagePreference: 'Spanish',
      unitId: 3,
      leaseEnd: '2024-10-15'
    }
  ])

  const [maintenanceTickets, setMaintenanceTickets] = useState([
    {
      ticketId: 1,
      propertyId: 1,
      unitId: 1,
      description: 'Leaky faucet in kitchen',
      priority: 'medium',
      status: 'open',
      createdAt: '2024-01-15',
      tenantName: 'John Smith'
    },
    {
      ticketId: 2,
      propertyId: 1,
      unitId: 2,
      description: 'HVAC not working',
      priority: 'high',
      status: 'in-progress',
      createdAt: '2024-01-14',
      tenantName: 'Vacant Unit'
    }
  ])

  const [chatMessages, setChatMessages] = useState([
    {
      messageId: 1,
      senderId: 'ai',
      content: 'Hello! I\'m your RentPilot AI assistant. How can I help you today?',
      timestamp: new Date().toISOString()
    }
  ])

  const addProperty = (property) => {
    setProperties(prev => [...prev, { ...property, propertyId: Date.now() }])
  }

  const addTenant = (tenant) => {
    setTenants(prev => [...prev, { ...tenant, tenantId: Date.now() }])
  }

  const addMaintenanceTicket = (ticket) => {
    setMaintenanceTickets(prev => [...prev, { ...ticket, ticketId: Date.now(), createdAt: new Date().toISOString().split('T')[0] }])
  }

  const updateMaintenanceTicket = (ticketId, updates) => {
    setMaintenanceTickets(prev => 
      prev.map(ticket => 
        ticket.ticketId === ticketId ? { ...ticket, ...updates } : ticket
      )
    )
  }

  const addChatMessage = (message) => {
    setChatMessages(prev => [...prev, { ...message, messageId: Date.now(), timestamp: new Date().toISOString() }])
  }

  const value = {
    properties,
    tenants,
    maintenanceTickets,
    chatMessages,
    addProperty,
    addTenant,
    addMaintenanceTicket,
    updateMaintenanceTicket,
    addChatMessage
  }

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  )
}