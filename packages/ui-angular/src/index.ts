import '@portfolio/ui'
import type { IconName } from '@portfolio/ui'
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

@Component({
  selector: 'pf-tag',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: '<portfolio-tag><ng-content /></portfolio-tag>',
})
export class TagComponent {}

@Component({
  selector: 'pf-card',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: '<portfolio-card><ng-content /></portfolio-card>',
})
export class CardComponent {}

@Component({
  selector: 'pf-icon',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template:
    '<portfolio-icon [attr.name]="name()" aria-hidden="true"></portfolio-icon>',
})
export class IconComponent {
  readonly name = input.required<IconName>()
}

@Component({
  selector: 'pf-section-heading',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template:
    '<portfolio-section-heading><span slot="label">{{ label() }}</span>{{ title() }}<span slot="accent">{{ accent() }}</span></portfolio-section-heading>',
})
export class SectionHeadingComponent {
  readonly label = input.required<string>()
  readonly title = input.required<string>()
  readonly accent = input.required<string>()
}

@Component({
  selector: 'pf-brand',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  template: '<portfolio-brand [attr.href]="href()"></portfolio-brand>',
})
export class BrandComponent {
  readonly href = input.required<string>()
}
