/**
 * Takes an array of items and assigns them to lanes based on start/end dates.
 * Items are sorted by start date and assigned to the first available lane.
 * @param {Array} items - Array of timeline items with start, end, id, and name
 * @returns {Array} An array of arrays containing items grouped by lane
 */
function assignLanes(items) {
  const sortedItems = [...items].sort((a, b) =>
    new Date(a.start) - new Date(b.start)
  )
  const lanes = []

  const assignItemToLane = (item) => {
    for (const lane of lanes) {
      const lastItem = lane[lane.length - 1]
      // Add small buffer to prevent items from touching
      const lastItemEnd = new Date(lastItem.end)
      const itemStart = new Date(item.start)
      
      if (lastItemEnd < itemStart) {
        lane.push(item)
        return
      }
    }
    lanes.push([item])
  }

  for (const item of sortedItems) {
    assignItemToLane(item)
  }
  
  return lanes
}

export default assignLanes
