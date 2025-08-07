/**
 * Utility functions for date calculations and formatting
 */

/**
 * Parse date string to Date object
 * @param {string} dateStr - Date in YYYY-MM-DD format
 * @returns {Date} Date object
 */
export const parseDate = (dateStr) => new Date(dateStr)

/**
 * Format date for display
 * @param {Date|string} date - Date object or string
 * @returns {string} Formatted date string
 */
export const formatDate = (date) => {
  const d = typeof date === 'string' ? parseDate(date) : date
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  })
}

export const getDaysInRange = (startDate, endDate) => {
  const start = parseDate(startDate)
  const end = parseDate(endDate)
  return (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)
}

export const getInitialDateRange = (items) => {
  if (!items.length) {
    const today = new Date()
    const start = new Date(today.getFullYear(), today.getMonth(), 1)
    const end = new Date(today.getFullYear(), today.getMonth() + 1, 0)
    return { start, end }
  }

  const allDates = items.flatMap(item => [parseDate(item.start), parseDate(item.end)])
  const minDate = new Date(Math.min.apply(null, allDates))
  const maxDate = new Date(Math.max.apply(null, allDates))

  const paddingDays = Math.ceil(getDaysInRange(minDate, maxDate) * 0.1)

  const start = new Date(minDate)
  start.setDate(start.getDate() - paddingDays)

  const end = new Date(maxDate)
  end.setDate(end.getDate() + paddingDays)

  return { start, end }
}

/**
 * Calculate position percentage for a date within a range
 * @param {Date|string} date - Target date
 * @param {Date} rangeStart - Range start date
 * @param {Date} rangeEnd - Range end date
 * @returns {number} Position as percentage (0-100)
 */
export const getPositionPercent = (date, rangeStart, rangeEnd) => {
  const targetDate = typeof date === 'string' ? parseDate(date) : date
  const totalDuration = rangeEnd.getTime() - rangeStart.getTime()
  if (totalDuration === 0) return 0
  const elapsed = targetDate.getTime() - rangeStart.getTime()
  return Math.max(0, Math.min(100, (elapsed / totalDuration) * 100))
}

/**
 * Calculate width percentage for an item within a range
 * @param {Object} item - Timeline item with start and end dates
 * @param {Date} rangeStart - Range start date
 * @param {Date} rangeEnd - Range end date
 * @returns {number} Width as percentage (0-100)
 */
export const getWidthPercent = (item, rangeStart, rangeEnd) => {
  const startDate = parseDate(item.start)
  const endDate = parseDate(item.end)
  const totalDuration = rangeEnd.getTime() - rangeStart.getTime()
  if (totalDuration === 0) return 0
  const itemDuration = endDate.getTime() - startDate.getTime()
  return Math.max(0.5, (itemDuration / totalDuration) * 100) // Minimum 0.5% width
}

/**
 * Generate date ticks for timeline axis
 * @param {Date} start - Range start
 * @param {Date} end - Range end
 * @returns {Array} Array of date objects with labels
 */
export const generateDateTicks = (start, end) => {
  if (!start || !end) return []

  const duration = end.getTime() - start.getTime()
  const oneHour = 60 * 60 * 1000
  const oneDay = 24 * oneHour
  const oneWeek = 7 * oneDay
  const oneMonth = 30 * oneDay
  const oneYear = 365 * oneDay

  let unit
  let step = 1
  let formatOptions

  if (duration <= oneHour * 6) { // Less than 6 hours -> 15-minute ticks
    unit = 'minute'
    step = 15
    formatOptions = { hour: '2-digit', minute: '2-digit' }
  } else if (duration <= oneDay * 2) { // Less than 2 days -> hourly ticks
    unit = 'hour'
    formatOptions = { hour: 'numeric' }
  } else if (duration <= oneWeek * 2) { // Less than 2 weeks -> daily ticks
    unit = 'day'
    formatOptions = { month: 'short', day: 'numeric' }
  } else if (duration <= oneMonth * 3) { // Less than 3 months -> weekly ticks
    unit = 'week'
    formatOptions = { month: 'short', day: 'numeric' }
  } else if (duration <= oneYear * 2) { // Less than 2 years -> monthly ticks
    unit = 'month'
    formatOptions = { month: 'long', year: 'numeric' }
  } else { // More than 2 years -> yearly ticks
    unit = 'year'
    formatOptions = { year: 'numeric' }
  }

  const ticks = []
  let current = new Date(start)

  // Align start date to the beginning of the unit
  if (unit === 'year') current.setMonth(0, 1)
  if (unit === 'month') current.setDate(1)
  if (unit === 'week') current.setDate(current.getDate() - current.getDay())
  if (['day', 'hour'].includes(unit)) current.setHours(0, 0, 0, 0)
  if (unit === 'minute') current.setMinutes(0, 0, 0)

  while (current <= end) {
    if (current >= start) {
      ticks.push(new Date(current))
    }

    switch (unit) {
      case 'year': current.setFullYear(current.getFullYear() + step); break
      case 'month': current.setMonth(current.getMonth() + step); break
      case 'week': current.setDate(current.getDate() + 7); break
      case 'day': current.setDate(current.getDate() + step); break
      case 'hour': current.setHours(current.getHours() + step); break
      case 'minute': current.setMinutes(current.getMinutes() + step); break
      default: break
    }
  }

  return ticks.map(t => ({
    date: t,
    label: t.toLocaleDateString('en-US', formatOptions)
  }))
}
