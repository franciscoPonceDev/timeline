import { useState, useRef, useCallback, useEffect } from 'react'

export function useResize (
  item,
  dateRange,
  onUpdate,
  containerRef,
  zoom,
  snapThreshold = 5
) {
  const [isResizing, setIsResizing] = useState(false)
  const [resizeType, setResizeType] = useState(null)
  const [resizeOffset, setResizeOffset] = useState(0)
  const resizeStartX = useRef(0)
  const originalDates = useRef({ start: null, end: null })
  const daysInView = useRef(0)

  const getDaysInRange = (start, end) => {
    const startDate = new Date(start)
    const endDate = new Date(end)
    return (endDate - startDate) / (1000 * 60 * 60 * 24)
  }

  const handleMouseDown = useCallback(
    (e, type) => {
      e.preventDefault()
      e.stopPropagation()

      setIsResizing(true)
      setResizeType(type)
      setResizeOffset(0)
      resizeStartX.current = e.clientX
      originalDates.current = { start: item.start, end: item.end }
      daysInView.current = getDaysInRange(dateRange.start, dateRange.end)

      document.body.style.cursor = 'col-resize'
    },
    [item, dateRange]
  )

  useEffect(() => {
    if (!isResizing) return

    const handleMouseMove = e => {
      e.preventDefault()
      if (!containerRef.current) return

      const deltaX = e.clientX - resizeStartX.current
      setResizeOffset(deltaX)
    }

    const handleMouseUp = e => {
      const deltaX = e.clientX - resizeStartX.current
      const containerWidth = containerRef.current.offsetWidth
      const daysPerPixel = daysInView.current / (containerWidth * zoom)
      const daysDragged = deltaX * daysPerPixel

      const snappedDays = Math.round(daysDragged / snapThreshold) * snapThreshold

      let newStart = new Date(originalDates.current.start)
      let newEnd = new Date(originalDates.current.end)
      let updated = false

      if (resizeType === 'resize-start') {
        newStart.setDate(newStart.getDate() + snappedDays)
        if (newStart < newEnd) {
          updated = true
        }
      } else if (resizeType === 'resize-end') {
        newEnd.setDate(newEnd.getDate() + snappedDays)
        if (newEnd > newStart) {
          updated = true
        }
      }

      if (updated) {
        onUpdate(item.id, {
          start: newStart.toISOString().split('T')[0],
          end: newEnd.toISOString().split('T')[0]
        })
      }

      setIsResizing(false)
      setResizeType(null)
      setResizeOffset(0)
      document.body.style.cursor = 'default'
    }

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseup', handleMouseUp, { once: true })

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
    }
  }, [
    isResizing,
    resizeType,
    item.id,
    onUpdate,
    containerRef,
    snapThreshold
  ])

  return { isResizing, resizeType, resizeOffset, handleMouseDown }
}

