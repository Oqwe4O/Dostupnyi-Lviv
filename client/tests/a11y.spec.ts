import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const PAGES = ['/', '/examples/apteka-na-horodotskii', '/criteria', '/about', '/add', '/nema-takoi'];
const SIZES = [
    { name: 'desktop', width: 1440, height: 900 },
    { name: 'mobile', width: 375, height: 812 },
];

for (const size of SIZES) {
    for (const path of PAGES) {
        test(`${path} (${size.name})`, async ({ page }) => {
            await page.setViewportSize({ width: size.width, height: size.height });
            await page.goto(path);

            const results = await new AxeBuilder({ page })
                .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
                .analyze();

            const problems = results.violations.flatMap((violation) =>
                violation.nodes.map((node) => `${violation.id}: ${node.target.join(' ')} — ${node.failureSummary}`),
            );

            expect(problems).toEqual([]);
        });
    }
}
