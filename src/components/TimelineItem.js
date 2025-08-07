import React, { useState, useCallback } from 'react'
import {
  getPositionPercent,
  getWidthPercent,
  formatDate
} from '../utils/dateUtils.js'
import { useDragAndDrop } from '../hooks/useDragAndDrop.js'
import { useResize } from '../hooks/useResize.js'
import { useTimelineContext } from '../context/TimelineContext.js'

function TimelineItem ({
  item,
  dateRange,
  zoom,
  laneIndex,
  isEditing,
  onUpdateItem,
  containerRef
}) {
  const { startEditing, stopEditing } = useTimelineContext()
  const {
    isDragging,
    dragOffset,
    handleMouseDown: handleDragMouseDown
  } = useDragAndDrop(item, dateRange, onUpdateItem, containerRef)
  const {
    isResizing,
    resizeType,
    resizeOffset,
    handleMouseDown: handleResizeMouseDown
  } = useResize(item, dateRange, onUpdateItem, containerRef, zoom)
  const [tempName, setTempName] = useState(item.name)

  const handleResizeStart = e => {
    e.stopPropagation()
    handleResizeMouseDown(e, 'resize-start')
  }

  const handleResizeEnd = e => {
    e.stopPropagation()
    handleResizeMouseDown(e, 'resize-end')
  }

  const handleDoubleClick = useCallback(() => {
    startEditing(item.id)
  }, [item.id, startEditing])

  const handleNameChange = useCallback(e => {
    setTempName(e.target.value)
  }, [])

  const handleNameSubmit = useCallback(
    e => {
      e.preventDefault()
      onUpdateItem(item.id, { name: tempName.trim() })
      stopEditing()
    },
    [item.id, tempName, onUpdateItem, stopEditing]
  )

  const handleNameKeyDown = useCallback(
    e => {
      if (e.key === 'Escape') {
        setTempName(item.name)
        stopEditing()
      }
    },
    [item.name, stopEditing]
  )

  const left = getPositionPercent(item.start, dateRange.start, dateRange.end)
  const width = getWidthPercent(item, dateRange.start, dateRange.end)

  const colors = [
    'bg-blue-500',
    'bg-green-500',
    'bg-purple-500',
    'bg-yellow-500',
    'bg-pink-500',
    'bg-indigo-500',
    'bg-red-500',
    'bg-gray-500'
  ]
  const colorClass = colors[laneIndex % colors.length]

  const itemStyle = {
    left: `${left}%`,
    width: `${width}%`,
    cursor: isDragging ? 'grabbing' : 'grab',
    transform: isDragging ? `translateX(${dragOffset}px)` : 'translateX(0)',
    transition: isDragging || isResizing ? 'none' : 'all 0.2s ease-in-out'
  }

  if (isResizing) {
    const containerWidth = containerRef.current.offsetWidth
    const pixelPerPercent = containerWidth / 100

    if (resizeType === 'resize-start') {
      const newLeft = left + resizeOffset / pixelPerPercent
      const newWidth = width - resizeOffset / pixelPerPercent
      itemStyle.left = `${newLeft}%`
      itemStyle.width = `${newWidth}%`
    } else if (resizeType === 'resize-end') {
      const newWidth = width + resizeOffset / pixelPerPercent
      itemStyle.width = `${newWidth}%`
    }
  }

  return (
    <div
      className={`absolute h-10 top-2 rounded-lg shadow-md border border-white/20 flex items-center justify-between px-3 ${
        isDragging || isResizing ? 'opacity-70 scale-105' : 'opacity-95'
      } ${colorClass} hover:shadow-lg hover:opacity-100 hover:scale-[1.02]`}
      style={itemStyle}
      onMouseDown={handleDragMouseDown}
      onDoubleClick={handleDoubleClick}
      title={`${item.name}\n${formatDate(item.start)} - ${formatDate(
        item.end
      )}`}
    >
      <div
        className='absolute left-0 top-0 w-2 h-full cursor-w-resize hover:bg-white/30 transition-colors rounded-l-lg'
        onMouseDown={handleResizeStart}
      />
      <div className='flex-1 text-white text-sm font-medium truncate px-2'>
        {isEditing
          ? (
          <form onSubmit={handleNameSubmit} className='w-full'>
            <input
              type='text'
              value={tempName}
              onChange={handleNameChange}
              onBlur={handleNameSubmit}
              onKeyDown={handleNameKeyDown}
              className='w-full bg-white/20 text-white placeholder-white/70 outline-none rounded px-1 py-0.5'
              autoFocus
            />
          </form>
            )
          : (
          <span className='drop-shadow-sm'>{item.name}</span>
            )}
      </div>
      <div
        className='absolute right-0 top-0 w-2 h-full cursor-e-resize hover:bg-white/30 transition-colors rounded-r-lg'
        onMouseDown={handleResizeEnd}
      />
    </div>
  )
}

export default React.memo(TimelineItem)
