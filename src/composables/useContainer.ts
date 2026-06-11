import { inject } from 'vue'
import { ContainerKey, type AppContainer } from '../di/container'

export function useContainer(): AppContainer {
  const container = inject(ContainerKey)
  if (!container) {
    throw new Error('AppContainer is not provided. Did you call registerDependencies(app)?')
  }
  return container
}
