import React, { useState, useRef } from 'react'
import { ZoomIn, ZoomOut, RotateCcw, HelpCircle } from 'lucide-react'
import TimelineGrid from './TimelineGrid.js'
import ItemList from './ItemList.js'
import Dashboard from './Dashboard.js'
import { useModal } from '../hooks/useModal.js'
import { Modal } from './Modal.js'
import { useTimelineContext } from '../context/TimelineContext.js'
import { Button } from './ui/button'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { ThemeToggle } from './theme-toggle'

function Timeline () {
  const { items, lanes, dateRange, updateItem } = useTimelineContext()
  const [zoom, setZoom] = useState(1)
  const containerRef = useRef(null)
  const [zoomInputValue, setZoomInputValue] = useState(Math.round(zoom * 100))
  const {
    isOpen: isHelpModalOpen,
    openModal: openHelpModal,
    closeModal: closeHelpModal
  } = useModal()

  const handleUpdateItem = (itemId, updates) => {
    if (updates.name && items.some(item => item.id !== itemId && item.name === updates.name)) {
      alert('An item with this name already exists.')
      return
    }
    updateItem(itemId, updates)
  }

  const handleZoom = (newZoom) => {
    const clampedZoom = Math.max(0.3, Math.min(newZoom, 2.5))
    setZoom(clampedZoom)
    setZoomInputValue(Math.round(clampedZoom * 100))
  }

  const handleResetZoom = () => handleZoom(1)

  const handleZoomInputChange = (e) => {
    const value = e.target.value.replace('%', '')
    setZoomInputValue(value)
  }

  const handleZoomInputKeyDown = (e) => {
    if (e.key === 'Enter') {
      const newZoom = parseInt(zoomInputValue, 10) / 100
      if (!isNaN(newZoom)) {
        handleZoom(newZoom)
      }
    }
  }

  if (!dateRange.start || !dateRange.end) {
    return <div>Loading timeline...</div>
  }

  return (
    <div className='p-4 md:p-6 lg:p-8 space-y-6 bg-background text-foreground'>
      <Card className='overflow-hidden'>
        <CardHeader className='flex flex-row items-start justify-between space-y-0 pb-2'>
          <div>
            <CardTitle className='text-2xl font-bold'>
              Project Timeline
            </CardTitle>
          </div>
          <div className='flex items-center space-x-2'>
            <Button
              onClick={openHelpModal}
              variant='outline'
              className='h-10 px-4'
            >
              <HelpCircle className='h-4 w-4 mr-2' />
              How to Use This Timeline
            </Button>
            <ThemeToggle />
            <div className='flex items-center space-x-1 bg-muted rounded-lg p-1'>
              <Button
                onClick={() => handleZoom(zoom + 0.05)}
                variant='ghost'
                size='icon'
                className='h-8 w-8'
                disabled={zoom >= 2.5}
              >
                <ZoomIn className='h-4 w-4' />
              </Button>
              <input
                type='text'
                value={`${zoomInputValue}%`}
                onChange={handleZoomInputChange}
                onKeyDown={handleZoomInputKeyDown}
                className='text-sm font-semibold w-16 text-center text-muted-foreground tabular-nums bg-transparent outline-none'
              />
              <Button
                onClick={() => handleZoom(zoom - 0.05)}
                variant='ghost'
                size='icon'
                className='h-8 w-8'
                disabled={zoom <= 0.3}
              >
                <ZoomOut className='h-4 w-4' />
              </Button>
              <Button
                onClick={handleResetZoom}
                variant='ghost'
                size='icon'
                className='h-8 w-8'
                disabled={zoom === 1}
              >
                <RotateCcw className='h-4 w-4' />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className='text-sm text-muted-foreground'>
            Visualize and manage your project tasks and deadlines.
          </div>
        </CardContent>
      </Card>

      <Dashboard />

      <TimelineGrid
        lanes={lanes}
        dateRange={dateRange}
        zoom={zoom}
        onUpdateItem={handleUpdateItem}
        containerRef={containerRef}
      />

      <div className='mt-8'>
        <ItemList />
      </div>

      <Modal
        isOpen={isHelpModalOpen}
        onClose={closeHelpModal}
        title='How to Use the Interactive Timeline'
        content={
          <div className='text-sm text-muted-foreground space-y-4'>
            <p>
              Welcome! This guide explains how to navigate and interact with the timeline.
            </p>
            <ul className='list-disc list-inside space-y-3'>
              <li>
                <strong>Zooming:</strong> Use the <code>+</code> and <code>-</code> buttons to zoom in and out. You can also enter a specific zoom percentage for precise control.
              </li>
              <li>
                <strong>Moving Items:</strong> Click and drag any item to move it to a different date.
              </li>
              <li>
                <strong>Resizing Items:</strong> Hover over an item and drag its handles to adjust the start and end dates.
              </li>
              <li>
                <strong>Editing Title:</strong> Double-click an item's title to edit it directly on the timeline. Press <code>Enter</code> to save your changes.
              </li>
            </ul>
            <div className='space-y-2 pt-2'>
              <h3 className='font-semibold text-base'>How Lanes Work</h3>
              <p>
                Items are automatically placed into "lanes" to keep the timeline organized and compact. Here’s how it works:
              </p>
              <ul className='list-disc list-inside space-y-2'>
                <li>
                  <strong>Space Efficiency:</strong> An item will share a lane with another if its start date is after the other item's end date. This minimizes empty space.
                </li>
                <li>
                  <strong>Readability:</strong> If an item is too short or its name is long, it might be moved to a new lane to ensure the text is readable.
                </li>
                <li>
                  <strong>No Overlap:</strong> Items in the same lane will never overlap, preventing visual clutter.
                </li>
              </ul>
            </div>
            <p className='pt-2'>
              The dashboard above provides a high-level summary of your project's progress.
            </p>
          </div>
        }
      />
    </div>
  )
}

export default Timeline

