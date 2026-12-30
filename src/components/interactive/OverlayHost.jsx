import { ChatbotDrawer } from './ChatbotDrawer.jsx'
import { TerminalDrawer } from './TerminalDrawer.jsx'

export function OverlayHost() {
  return (
    <>
      <TerminalDrawer />
      <ChatbotDrawer />
    </>
  )
}
