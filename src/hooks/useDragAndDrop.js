import { useState, useRef, useCallback, useEffect } from 'react'

export function useDragAndDrop (
  item,
  dateRange,
  onUpdate,
  containerRef,
  snapThreshold = 5
) {
  const [isDragging, setIsDragging] = useState(false)
  const [dragOffset, setDragOffset] = useState(0)
  const dragStartX = useRef(0)
  const originalDates = useRef({ start: null, end: null })
  const daysInView = useRef(0)

  const getDaysInRange = (start, end) => {
    const startDate = new Date(start)
    const endDate = new Date(end)
    return (endDate - startDate) / (1000 * 60 * 60 * 24)
  }

  const handleMouseDown = useCallback(
    e => {
      e.preventDefault()
      e.stopPropagation()

      setIsDragging(true)
      setDragOffset(0)
      dragStartX.current = e.clientX
      originalDates.current = { start: item.start, end: item.end }
      daysInView.current = getDaysInRange(dateRange.start, dateRange.end)

      document.body.style.cursor = 'grabbing'
    },
    [item, dateRange]
  )

  useEffect(() => {
    if (!isDragging) return

    const handleMouseMove = e => {
      e.preventDefault()
      if (!containerRef.current) return

      const deltaX = e.clientX - dragStartX.current
      setDragOffset(deltaX)
    }

    const handleMouseUp = e => {
      const deltaX = e.clientX - dragStartX.current
      const containerWidth = containerRef.current.offsetWidth
      const daysPerPixel = daysInView.current / containerWidth
      const daysDragged = deltaX * daysPerPixel

      const snappedDays = Math.round(daysDragged / snapThreshold) * snapThreshold

      const newStart = new Date(originalDates.current.start)
      const newEnd = new Date(originalDates.current.end)

      newStart.setDate(newStart.getDate() + snappedDays)
      newEnd.setDate(newEnd.getDate() + snappedDays)

      onUpdate(item.id, {
        start: newStart.toISOString().split('T')[0],
        end: newEnd.toISOString().split('T')[0]
      })

      setIsDragging(false)
      setDragOffset(0)
      document.body.style.cursor = 'default'
    }

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseup', handleMouseUp, { once: true })

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
    }
  }, [isDragging, item.id, onUpdate, containerRef, snapThreshold])

  return { isDragging, dragOffset, handleMouseDown }
}
