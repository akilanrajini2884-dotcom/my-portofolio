import { ArrowLeft } from 'lucide-react'
import { Button } from '../components/ui/Button.jsx'
import { GlassCard } from '../components/ui/GlassCard.jsx'
import { SectionHeader } from '../components/ui/SectionHeader.jsx'
import { useDocumentMeta } from '../hooks/useDocumentMeta.js'

export default function NotFoundPage({
  eyebrow = 'Route Not Found',
  title = "This coordinate doesn't exist",
  description = 'The page you requested may have moved or is not part of this portfolio.',
  backTo = '/',
  backLabel = 'Return Home',
} = {}) {
  useDocumentMeta({
    title: '404 Not Found',
    description,
  })

  return (
    <main id="main-content" className="mx-auto flex min-h-[80svh] max-w-[1360px] items-center px-6 pt-32 pb-20 sm:px-8 lg:px-10">
      <GlassCard padding="lg" className="w-full max-w-2xl">
        <SectionHeader
          index="404"
          eyebrow={eyebrow}
          title={title}
          description={description}
        />
        <div className="mt-8">
          <Button variant="primary" to={backTo}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {backLabel}
          </Button>
        </div>
      </GlassCard>
    </main>
  )
}
