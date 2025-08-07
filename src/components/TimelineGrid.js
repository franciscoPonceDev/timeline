import React from 'react'
import TimelineLanes from './TimelineLanes'
import {
  generateDateTicks,
  getPositionPercent
} from '../utils/dateUtils.js'

function TimelineGrid ({
  lanes,
  dateRange,
  zoom,
  onUpdateItem,
  containerRef
}) {
  const dateTicks = generateDateTicks(dateRange.start, dateRange.end)
  const contentWidth = 3000 * zoom

  return (
    <div
      ref={containerRef}
      className='relative bg-background border border-border rounded-lg overflow-x-auto'
    >
      <div className='relative' style={{ width: `${contentWidth}px` }}>
        <div className='sticky top-0 h-14 bg-muted/50 border-b border-border z-20'>
          <div className='relative h-full flex items-center px-4'>
            {dateTicks.map(({ date, label }, index) => {
              const position = getPositionPercent(
                date,
                dateRange.start,
                dateRange.end
              )
              return (
                <div
                  key={index}
                  className='absolute top-0 flex flex-col items-center h-full pt-2'
                  style={{ left: `${position}%` }}
                >
                  <div className='w-px h-2 bg-muted-foreground/40 mb-1' />
                  <span className='text-xs text-muted-foreground font-medium whitespace-nowrap'>
                    {label}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
        <TimelineLanes
          lanes={lanes}
          dateRange={dateRange}
          zoom={zoom}
          onUpdateItem={onUpdateItem}
          containerRef={containerRef}
        />
        {(() => {
          const today = new Date()
          if (
            dateRange.start &&
            dateRange.end &&
            today >= dateRange.start &&
            today <= dateRange.end
          ) {
            const position = getPositionPercent(
              today,
              dateRange.start,
              dateRange.end
            )
            return (
              <div
                className='absolute top-0 bottom-0 w-0.5 bg-destructive z-20 pointer-events-none'
                style={{ left: `${position}%` }}
              >
                <div className='sticky top-14'>
                  <div className='absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-full'>
                    <div className='bg-destructive text-destructive-foreground text-xs px-2 py-1 rounded-md whitespace-nowrap shadow-md'>
                      Today
                    </div>
                  </div>
                </div>
              </div>
            )
          }
          return null
        })()}
      </div>
    </div>
  )
}

export default TimelineGrid
