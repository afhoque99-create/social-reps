import { Card } from './Card'
import { Screen } from './Screen'

export function ComingSoon({ title, when, what }: { title: string; when: string; what: string }) {
  return (
    <Screen title={title} subtitle={when}>
      <Card>
        <p>{what}</p>
      </Card>
    </Screen>
  )
}
