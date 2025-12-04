let page;

beforeEach(async () => {
  page = await browser.newPage();
});

afterEach(() => {
  page.close();
});

describe('Testing GitHub Team Page', () => {
  // jest.setTimeout(15000);
  beforeEach(async () => {
    await page.goto('https://github.com/team');
  }, 15000);

  test("The h1 header content'", async () => {
    const expected = ' · GitHub';
    const firstLink = await page.$('header div div a');
    await firstLink.click();
    await page.waitForSelector('h1');
    const actual = await page.title();

    expect(actual).toContain(expected);
  }, 30000);

  test('The first link attribute', async () => {
    const expected = '#start-of-content';
    const actual = await page.$eval('a', (link) => link.getAttribute('href'));

    expect(actual).toEqual(expected);
  });

  test('The page contains Sign in button', async () => {
    const expected = 'Sign up for free';
    const btnSelector = '.btn-muted-mktg.btn-large-mktg';
    await page.waitForSelector(btnSelector, {
      visible: true,
    });
    // await page.evaluate(() => {debugger});
    const actual = await page.$eval(btnSelector, (link) => link.textContent);

    expect(actual).toContain(expected);
  }, 12000);
});

describe('Testing GitHub Education Page', () => {
  beforeEach(async () => {
    await page.goto('https://github.com/education');
  }, 10000);

  test('Verify text in the depth', async () => {
    const expected = 'GitHub Education';
    const actual = await page.$$eval('[data-testid="Label"] span', (spans) =>
      spans.map((span) => span.textContent.trim()),
    );

    expect(actual.includes(expected)).toBe(true);
  });

  it('Avatar has proper dimensions', async () => {
    const expectedSize = 48;
    const tolerance = 1;
    const avatarElement = await page.waitForSelector('[data-testid="Avatar"]');
    const actual = await avatarElement.boundingBox();

    expect(actual.width).toBeCloseTo(expectedSize, tolerance);
    expect(actual.height).toBeCloseTo(expectedSize, tolerance);
  });
});

test('Check Subscribe button href attribute', async () => {
  const expected = 'https://github.com/newsletter';
  await page.goto('https://github.com');
  const btnSelector = '.btn-mktg.mb-4.btn-muted-mktg';
  const actual = await page.$eval(btnSelector, (link) =>
    link.getAttribute('href'),
  );

  expect(actual).toEqual(expected);
}, 10000);
