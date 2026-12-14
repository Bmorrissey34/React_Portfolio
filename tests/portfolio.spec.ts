import { expect, test, type Page } from '@playwright/test';

async function expectNoHorizontalOverflow(page: Page) {
  const dimensions = await page.evaluate(() => ({
    content: document.documentElement.scrollWidth,
    viewport: document.documentElement.clientWidth,
  }));

  expect(dimensions.content).toBeLessThanOrEqual(dimensions.viewport + 1);
}

test.beforeEach(async ({ page }) => {
  // Keep these layout and interaction checks independent of GitHub availability.
  await page.route('https://api.github.com/users/Bmorrissey34/repos**', (route) =>
    route.fulfill({
      json: [
        {
          id: 1,
          name: 'example-project',
          html_url: 'https://github.com/Bmorrissey34/example-project',
          description: 'A recent development project.',
          language: 'TypeScript',
          topics: ['web-development'],
          updated_at: '2026-12-01T12:00:00Z',
          fork: false,
        },
      ],
    }),
  );
});

test('desktop content and project navigation remain usable', async ({ page }) => {
  const runtimeErrors: string[] = [];
  page.on('pageerror', (error) => runtimeErrors.push(error.message));
  await page.goto('/');

  await expect(page.locator('#home h1')).toBeVisible();
  await expectNoHorizontalOverflow(page);

  await page.locator('#home a[href="#projects"]').first().click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(page.locator('#projects h2')).toBeInViewport();
  await expect(page.locator('#projects h3')).toHaveCount(6);
  await expect(page.locator('#experience')).not.toContainText('Technology Consultant');

  const buildDetails = page.locator('#projects details').first();
  await expect(buildDetails.locator('ul')).toBeHidden();
  await buildDetails.getByText('Behind the build', { exact: true }).click();
  await expect(buildDetails).toHaveAttribute('open', '');
  await expect(buildDetails.locator('ul')).toBeVisible();

  const projectLinks = page.locator('#projects a[target="_blank"]');
  expect(await projectLinks.count()).toBeGreaterThanOrEqual(6);
  for (const link of await projectLinks.all()) {
    await expect(link).toHaveAttribute('href', /^https:\/\//);
    await expect(link).toHaveAttribute('rel', /noreferrer|noopener/);
  }

  expect(runtimeErrors).toEqual([]);
});

test('project screenshots and resume resolve', async ({ page, request }) => {
  await page.goto('/');
  const images = page.locator('#projects img');
  expect(await images.count()).toBeGreaterThanOrEqual(6);

  for (const image of await images.all()) {
    await image.scrollIntoViewIfNeeded();
    await expect
      .poll(() => image.evaluate((element) => {
        const screenshot = element as HTMLImageElement;
        return screenshot.complete && screenshot.naturalWidth > 0;
      }))
      .toBe(true);
  }

  const resumeLink = page.locator('a[download][href$=".pdf"]').first();
  await expect(resumeLink).toHaveAttribute('href', '/Brendan_Morrissey_Resume.pdf');
  const resumeResponse = await request.get('/Brendan_Morrissey_Resume.pdf');
  expect(resumeResponse.ok()).toBe(true);
  expect((await resumeResponse.body()).subarray(0, 5).toString()).toBe('%PDF-');
});

test('mobile menu supports Escape, focus return, and anchor navigation', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expectNoHorizontalOverflow(page);

  const menuButton = page.getByRole('button', { name: 'Open navigation', exact: true });
  await menuButton.click();
  const closeButton = page.getByRole('button', { name: 'Close navigation', exact: true });
  await expect(closeButton).toHaveAttribute('aria-expanded', 'true');
  await page.keyboard.press('Escape');
  await expect(menuButton).toHaveAttribute('aria-expanded', 'false');
  await expect(menuButton).toBeFocused();

  await menuButton.click();
  await page.locator('#primary-navigation a[href="#projects"]').click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(menuButton).toHaveAttribute('aria-expanded', 'false');
  await expectNoHorizontalOverflow(page);

  await page.locator('#contact').scrollIntoViewIfNeeded();
  await expect(page.locator('#contact a[href^="mailto:"]').first()).toBeVisible();
  await expectNoHorizontalOverflow(page);
});

test('animations can be paused and resumed', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  await page.getByRole('button', { name: 'Pause animations', exact: true }).click();
  await expect(page.locator('.motion-root')).toHaveAttribute('data-motion', 'reduced');
  await expect(page.locator('#home h1')).toBeVisible();
  await page.getByRole('button', { name: 'Resume animations', exact: true }).click();
  await expect(page.locator('.motion-root')).toHaveAttribute('data-motion', 'full');
});

test('system reduced motion keeps content visible and disables smooth scrolling', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('.motion-root')).toHaveAttribute('data-motion', 'reduced');
  await expect(page.locator('#home h1')).toBeVisible();
  await expect(page.locator('#projects h3').first()).toBeVisible();
  await expect(page.locator('.orbit-globe')).toHaveCSS('animation-name', 'none');
  await expect(page.getByRole('button', { name: 'Animations reduced by system preference', exact: true })).toBeDisabled();
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe('auto');
  await expectNoHorizontalOverflow(page);
});

test('recent repositories expand and collapse without leaving the page', async ({ page }) => {
  await page.route('https://api.github.com/users/Bmorrissey34/repos**', (route) =>
    route.fulfill({
      json: Array.from({ length: 5 }, (_, index) => ({
        id: index + 1,
        name: `example-project-${index + 1}`,
        html_url: `https://github.com/Bmorrissey34/example-project-${index + 1}`,
        description: 'A recent development project.',
        language: 'TypeScript',
        topics: ['web-development'],
        updated_at: `2026-12-${String(10 - index).padStart(2, '0')}T12:00:00Z`,
        fork: false,
      })),
    }),
  );
  await page.goto('/');
  const repositories = page.locator('#public-repositories article');
  await expect(repositories).toHaveCount(3);
  const showMore = page.getByRole('button', { name: 'Show more repositories', exact: true });
  await expect(showMore).toHaveAttribute('aria-expanded', 'false');
  await showMore.click();
  await expect(repositories).toHaveCount(5);
  await expect(page.getByRole('link', { name: 'example-project-5 on GitHub (opens in a new tab)', exact: true })).toBeVisible();
  const showFewer = page.getByRole('button', { name: 'Show fewer repositories', exact: true });
  await expect(showFewer).toHaveAttribute('aria-expanded', 'true');
  await showFewer.click();
  await expect(repositories).toHaveCount(3);
  await expect(showMore).toHaveAttribute('aria-expanded', 'false');
  await expect(page).toHaveURL('http://127.0.0.1:3000/');
});

test('portfolio and resume links remain visible without JavaScript', async ({ browser }) => {
  const context = await browser.newContext({
    javaScriptEnabled: false,
    viewport: { width: 390, height: 844 },
  });
  const page = await context.newPage();
  await page.goto('http://127.0.0.1:3000/');
  await expect(page.locator('#home h1')).toBeVisible();
  await expect(page.locator('#projects h3').first()).toBeVisible();
  await expect(page.locator('#experience')).toBeVisible();
  await expect(page.locator('a[download][href$=".pdf"]').first()).toBeVisible();
  await expect(page.locator('#contact a[href^="mailto:"]').first()).toBeVisible();
  await expectNoHorizontalOverflow(page);
  await page.locator('#home a[href="#projects"]').first().click();
  await expect(page).toHaveURL(/#projects$/);
  await expect(page.locator('#projects h2')).toBeInViewport();
  await context.close();
});
