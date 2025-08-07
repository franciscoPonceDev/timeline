import React from 'react'
import TimelineItem from './TimelineItem.js'
import {
  generateDateTicks,
  getPositionPercent
} from '../utils/dateUtils.js'
import { useTimelineContext } from '../context/TimelineContext.js'

function TimelineLanes ({
  lanes,
  dateRange,
  zoom,
  onUpdateItem,
  containerRef
}) {
  const { editingItem } = useTimelineContext()
  const dateTicks = generateDateTicks(dateRange.start, dateRange.end)

  return (
    <div
      className='relative grid'
      style={{
        gridTemplateColumns: '100px 1fr',
        minHeight: `${Math.max(400, lanes.length * 56)}px`
      }}
    >
      {lanes.map((lane, laneIndex) => (
        <React.Fragment key={laneIndex}>
          <div
            className={`
              sticky left-0 h-14 flex items-center z-10
              border-b border-border/50 last:border-b-0
              ${laneIndex % 2 === 0 ? 'bg-background' : 'bg-muted/10'}
            `}
          >
            <div className='bg-muted/80 backdrop-blur-sm text-sm text-muted-foreground font-medium px-3 py-1 rounded-r-lg border-r border-border'>
              Lane {laneIndex + 1}
            </div>
          </div>
          <div
            className={`
              relative h-14 border-b border-border/50 last:border-b-0
              ${laneIndex % 2 === 0 ? 'bg-background' : 'bg-muted/10'}
            `}
          >
            {dateTicks.map(({ date }, tickIndex) => {
              const position = getPositionPercent(
                date,
                dateRange.start,
                dateRange.end
              )
              return (
                <div
                  key={tickIndex}
                  className='absolute top-0 w-px h-full bg-border/30'
                  style={{ left: `${position}%` }}
                />
              )
            })}
            <div className='relative h-full px-4'>
              {lane.map(item => (
                <TimelineItem
                  key={item.id}
                  item={item}
                  dateRange={dateRange}
                  zoom={zoom}
                  laneIndex={laneIndex}
                  isEditing={editingItem === item.id}
                  onUpdateItem={onUpdateItem}
                  containerRef={containerRef}
                />
              ))}
            </div>
          </div>
        </React.Fragment>
      ))}
    </div>
  )
}

export default TimelineLanes

