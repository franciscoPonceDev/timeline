import React from 'react'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Users, Calendar, Clock } from 'lucide-react'
import { useTimelineContext } from '../context/TimelineContext.js'

function Dashboard () {
  const { items, dateRange } = useTimelineContext()
  const totalItems = items.length
  const duration = dateRange.end - dateRange.start
  const totalDays = Math.ceil(duration / (1000 * 60 * 60 * 24))

  const avgDuration =
    totalItems > 0
      ? (
          items.reduce(
            (acc, item) =>
              acc + (new Date(item.end) - new Date(item.start)),
            0
          ) /
          totalItems /
          (1000 * 60 * 60 * 24)
        ).toFixed(1)
      : 0

  return (
    <div className='grid gap-2 md:grid-cols-3'>
      <Card>
        <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-1'>
          <CardTitle className='text-xs font-medium'>Total Items</CardTitle>
          <Users className='h-3 w-3 text-muted-foreground' />
        </CardHeader>
        <CardContent>
          <div className='text-lg font-bold'>{totalItems}</div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-1'>
          <CardTitle className='text-xs font-medium'>
            Timeline Duration
          </CardTitle>
          <Calendar className='h-3 w-3 text-muted-foreground' />
        </CardHeader>
        <CardContent>
          <div className='text-lg font-bold'>{totalDays} days</div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className='flex flex-row items-center justify-between space-y-0 pb-1'>
          <CardTitle className='text-xs font-medium'>
            Avg. Item Duration
          </CardTitle>
          <Clock className='h-3 w-3 text-muted-foreground' />
        </CardHeader>
        <CardContent>
          <div className='text-lg font-bold'>{avgDuration} days</div>
        </CardContent>
      </Card>
    </div>
  )
}

export default Dashboard
