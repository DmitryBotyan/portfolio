import { expect, test } from 'bun:test'
import { siteYear } from '../src/lib/siteYear'
import { content } from '../src/content'
import { getAllServices } from '../src/services-data'

test('the site changes year at midnight in Moscow', () => {
  const midnight = Date.parse('2027-01-01T00:00:00+03:00')
  expect(siteYear(midnight - 1)).toBe(2026)
  expect(siteYear(midnight)).toBe(2027)
})

for (const lang of ['ru', 'en'] as const) {
  test(`${lang} pricing, service titles and blog description use the requested year`, () => {
    for (const year of [2027, 2028]) {
      const copy = content[lang]
      expect(copy.services.subheading(year)).toContain(String(year))
      expect(copy.blog.indexSubheading(year)).toContain(String(year))
      for (const service of getAllServices(lang)) {
        expect(service.metaTitle(year)).toContain(String(year))
      }
    }
  })
}
