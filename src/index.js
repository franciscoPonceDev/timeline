import React from 'react'
import ReactDOM from 'react-dom/client'
import Timeline from './components/Timeline.js'
import { ThemeProvider } from './components/theme-provider.js'
import { TimelineProvider } from './context/TimelineContext.js'
import timelineItems from './timelineItems.js'
import './app.css'

const App = () => {
  return (
    <ThemeProvider defaultTheme='dark' storageKey='timeline-ui-theme'>
      <TimelineProvider initialItems={timelineItems}>
        <div className='min-h-screen bg-background p-6'>
          <div className='max-w-7xl mx-auto'>
            <Timeline />
          </div>
        </div>
      </TimelineProvider>
    </ThemeProvider>
  )
}

const root = ReactDOM.createRoot(document.getElementById('root'))
root.render(<App />)
