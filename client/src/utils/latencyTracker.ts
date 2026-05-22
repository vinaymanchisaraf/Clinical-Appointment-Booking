export const trackLatency = () => {
  const start = performance.now()
  return performance.now() - start
}