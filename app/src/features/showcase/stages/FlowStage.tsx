import { motion, useTransform, type MotionValue } from 'motion/react'
import { flow, E_IO, E_OUT, lin, show, type StageProps } from '../choreography'
import { memo } from 'react'
import { ArrowDown } from 'lucide-react'
import type { FlowItem } from '../showcase.types'

export const FlowStage = memo(function FlowStage({ visual }: { visual: FlowItem['visual'] }) {
  return <ol className="mx-auto w-full max-w-xs text-center">
    {visual.nodes.map((node, i) => <li key={node.id}>
      {i > 0 && <ArrowDown className="mx-auto my-1 text-primary" aria-hidden />}
      <div className="rounded-control bg-background p-3 font-medium">
        {node.label}
        {node.detail && <span className="block text-sm font-normal text-muted-foreground">{node.detail}</span>}
      </div>
    </li>)}
  </ol>
})

type Cue = { progress: MotionValue<number>; index: number; count: number }

function Connector({ progress, index, count }: Cue) {
  const start = flow.node(index, count)[0]
  const end = flow.node(index + 1, count)[0]
  const scaleY = useTransform(progress, [start, end], show, { ease: lin })
  return <motion.div className="mx-auto h-6 w-0.5 origin-top bg-primary" style={{ scaleY }} />
}

function Node({ progress, index, count, node }: Cue & { node: FlowItem['visual']['nodes'][number] }) {
  const range = flow.node(index, count)
  const opacity = useTransform(progress, range, show, { ease: E_OUT })
  const y = useTransform(progress, range, flow.y, { ease: E_OUT })
  return <li>
    {index > 0 && <Connector progress={progress} index={index - 1} count={count} />}
    <motion.div className="rounded-control bg-background p-3 font-medium" style={{ opacity, y }}>
      {node.label}
      {node.detail && <span className="block text-sm font-normal text-muted-foreground">{node.detail}</span>}
    </motion.div>
  </li>
}

export const AnimatedFlow = memo(function AnimatedFlow({ visual, progress }: StageProps<FlowItem['visual']>) {
  const opacity = useTransform(progress, flow.enter, show, { ease: E_IO })
  return <motion.div className="absolute inset-0 z-50 grid place-items-center p-frame"
    style={{ opacity }}>
    <ol className="w-full max-w-xs text-center">
      {visual.nodes.map((node, index) =>
        <Node key={node.id} node={node} progress={progress} index={index} count={visual.nodes.length} />)}
    </ol>
  </motion.div>
})
