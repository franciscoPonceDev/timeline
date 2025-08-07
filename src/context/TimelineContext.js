import React, { createContext, useContext, useState, useMemo, useCallback } from 'react'
import assignLanes from '../assignLanes.js'
import { getInitialDateRange } from '../utils/dateUtils.js'

const TimelineContext = createContext()

export function TimelineProvider ({ children, initialItems }) {
  const [items, setItems] = useState(initialItems)
  const [editingItem, setEditingItem] = useState(null)

  const lanes = useMemo(() => assignLanes(items), [items])
  const dateRange = useMemo(() => getInitialDateRange(items), [items])

  const updateItem = useCallback((itemId, updates) => {
    setItems(prevItems =>
      prevItems.map(item =>
        item.id === itemId ? { ...item, ...updates } : item
      )
    )
  }, [])

  const addItem = useCallback((item) => {
    setItems(prevItems => [...prevItems, item])
  }, [])

  const deleteItem = useCallback((itemId) => {
    setItems(prevItems => prevItems.filter(item => item.id !== itemId))
  }, [])

  const startEditing = useCallback((itemId) => {
    setEditingItem(itemId)
  }, [])

  const stopEditing = useCallback(() => {
    setEditingItem(null)
  }, [])

  const value = useMemo(
    () => ({
      items,
      lanes,
      dateRange,
      editingItem,
      updateItem,
      addItem,
      deleteItem,
      startEditing,
      stopEditing
    }),
    [items, lanes, dateRange, editingItem, updateItem, addItem, deleteItem, startEditing, stopEditing]
  )

  return (
    <TimelineContext.Provider value={value}>
      {children}
    </TimelineContext.Provider>
  )
}

export function useTimelineContext () {
  const context = useContext(TimelineContext)
  if (!context) {
    throw new Error('useTimelineContext must be used within a TimelineProvider')
  }
  return context
}

