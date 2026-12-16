import '@portfolio/ui'
import { Component, CUSTOM_ELEMENTS_SCHEMA, input } from '@angular/core'

@Component({
  selector: 'pf-metric',
  standalone: true,
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template:
    '<portfolio-metric><span slot="label">{{ label() }}</span><ng-content /></portfolio-metric>',
})
export class MetricComponent {
  readonly label = input.required<string>()
}
