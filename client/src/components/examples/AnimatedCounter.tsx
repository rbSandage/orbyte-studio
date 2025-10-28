import AnimatedCounter from '../AnimatedCounter'

export default function AnimatedCounterExample() {
  return (
    <div className="p-8">
      <div className="text-6xl font-bold">
        <AnimatedCounter end={150} suffix="+" />
      </div>
    </div>
  )
}
