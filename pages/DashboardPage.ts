import { Page, Locator } from '@playwright/test';
import { ensureAuthenticated } from '../utils/auth-helper';
export class DashboardPage {
  readonly page: Page;
  // filters
  readonly startDateFilter: Locator;
  readonly endDateFilter: Locator;
  readonly serviceFilter: Locator;
  readonly statusFilter: Locator;
  readonly destinationFilter: Locator;
  readonly attemptsFilter: Locator;

  // sorting
  readonly dateSort: Locator;
  readonly statusSort: Locator;
  readonly serviceSort: Locator;
  readonly destinationSort: Locator;

  // table
  readonly logsColumns: Locator;
  readonly logsRows: Locator;

  // columns
  readonly serviceCells: Locator;
  readonly statusCells: Locator;
  readonly destinationCells: Locator;
  readonly dateCells: Locator;
  readonly attemptsCells: Locator;

  // pagination
  readonly paginationLimit25: Locator;
  readonly paginationLimit50: Locator;
  readonly paginationLimit100: Locator;
  readonly paginationLimit: Locator;
  readonly nextPage: Locator;
  readonly previousPage: Locator;
  // empty table state
  readonly emptyStateMessage: Locator;
  
  constructor(page: Page) {
    this.page = page;
    // Initialize filter locators
    this.startDateFilter = page.getByLabel('Start Date');
    this.endDateFilter = page.getByLabel('End Date');
    this.serviceFilter = page.getByLabel('Service');
    this.statusFilter = page.getByLabel('Status');
    this.destinationFilter = page.getByLabel('Destination');
    this.attemptsFilter = page.getByLabel('Attempts');
    // Initialize sorting locators
    this.dateSort = page.getByRole('button', { name: 'Date' })
    this.statusSort = page.getByRole('button', { name: 'Status' });
    this.serviceSort = page.locator('th').getByRole('button', { name: 'Service' });
    this.destinationSort = page.getByRole('button', { name: 'Destination' });
    // Initialize table structure locators
    this.logsColumns = page.locator('thead tr th');
    this.logsRows = page.locator('tbody tr');

    // empty table data state locator
    this.emptyStateMessage = this.page.getByText('No Data Found');

    // Initialize column cells locators
    this.serviceCells = page.locator('tbody tr td:nth-child(3)');
    this.statusCells = page.locator('tbody tr td:nth-child(5)');
    this.destinationCells = page.locator('tbody tr td:nth-child(4)');
    this.dateCells = page.locator('tbody tr td:nth-child(2)');
    this.attemptsCells = page.locator('tbody tr td:nth-child(6)');

    // Initialize pagination locators
    this.paginationLimit25 = page.getByRole('option', { name: '25' });
    this.paginationLimit50 = page.getByRole('option', { name: '50' });
    this.paginationLimit100 = page.getByRole('option', { name: '100' });
    this.paginationLimit = page.locator('#_r_a_');
    this.nextPage = page.getByRole('button', { name: 'Go to next page' });
    this.previousPage = page.getByRole('button', { name: 'Go to previous page' });
  }
  // Navigates to dashboard page and waits until page loads completely
  async navigateToDashboardPage(){
    await this.page.goto('/dashboard');
    await ensureAuthenticated(this.page);
    await this.page.waitForURL('/dashboard');
  }
  // Converts dashboard date string into valid JS Date object after removing ordinal suffix
  parseDate(dateStr: string): Date {
    if (!dateStr) throw new Error('Empty date');

    // Remove ordinal suffix (st, nd, rd, th)
    const cleaned = dateStr.replace(/(\d+)(st|nd|rd|th)/, '$1');
    const parsed = new Date(cleaned);

    if (isNaN(parsed.getTime())) {
      throw new Error(`Invalid date format: ${dateStr}`);
    }
    return parsed;
  }
  // Retrieves all text values from a given column locator
  async getColumnValues(column: Locator): Promise<string[]> {
    return await column.allTextContents();
  }
  // Navigates through pagination until last page is reached
  async goToLastPage(): Promise<void> {
    while (true) {
      const isNextDisabled = await this.nextPage.isDisabled();
      if (isNextDisabled) break;
      await this.nextPage.click();
    }
  }
  // Applies sorting on specified column and waits for table reload
  async applySort(locator: Locator): Promise<void> {
    await locator.click();
    await this.waitForTableUpdate();
  }
  // Applies filter value and expands pagination size to capture maximum dataset
  async applyFilter(locator: Locator, value: string): Promise<void> {
    await locator.fill(value);
    await this.changePaginationSize(this.paginationLimit100);
    await this.waitForTableUpdate();
  }
  // Changes pagination size and waits until updated table loads
  async changePaginationSize(pageSize: Locator): Promise<void> {
    await this.paginationLimit.click();
    await pageSize.click();
    await this.waitForTableUpdate();
  }
  // Returns number of visible rows in logs table
  async getRowsCount(): Promise<number> {
    await this.waitForTableUpdate();
    return await this.logsRows.count();
  }
  // Retrieves all table header column names
  async getTableHeaders(): Promise<string[]> {
    return await this.logsColumns.allTextContents();
  }
  // wait for the pagination table to load
  async waitForTableUpdate(): Promise<void> {
  await Promise.race([
    this.logsRows.first().waitFor({ state: 'visible' }),
    this.emptyStateMessage.waitFor({ state: 'visible' }),
  ]);
}
  // Returns column values that do NOT match applied filter condition
  async getInvalidColumnValues(column: Locator, expected: string): Promise<string[]> {
    const invalid: string[] = [];
    while (true) {
      const values = await column.allTextContents();
      for (const val of values) {
        if (!val.toLowerCase().includes(expected.toLowerCase())) {
          invalid.push(val);
        }
      }
      const isNextDisabled = await this.nextPage.isDisabled();
      if (isNextDisabled) break;
      await this.nextPage.click();
    }
    return invalid;
  }
  // Returns destination values that do NOT match applied destination filter
  async getInvalidDestinationValues(expected: string): Promise<string[]> {
    const invalid: string[] = [];
    while (true) {
      const values = await this.destinationCells
        .locator('div')
        .evaluateAll((elements) => elements.map((el) => el.getAttribute('aria-label')).filter(Boolean) as string[]);
      for (const val of values) {
        if (!val.toLowerCase().includes(expected.toLowerCase())) {
          invalid.push(val);
        }
      }
      const isNextDisabled = await this.nextPage.isDisabled();
      if (isNextDisabled) break;
      await this.nextPage.click();
    }
    return invalid;
  }
  // Validates alphabetical sorting order for string-based columns
validateStringSorting(values: string[], order: 'asc' | 'desc' = 'asc'): boolean {
  const extractStatus = (str: string) => {
    return str
      .toLowerCase()
      .split(':')
      .pop() 
      ?.trim() ?? '';
  };
  for (let i = 0; i < values.length - 1; i++) {
    const current = extractStatus(values[i]);
    const next = extractStatus(values[i + 1]);

    if (order === 'asc' && current > next) {
      throw new Error(`Sorting failed at index ${i}: ${values[i]} < ${values[i + 1]}`);
    }

    if (order === 'desc' && current < next) {
      throw new Error(`Sorting failed at index ${i}: ${values[i]} < ${values[i + 1]}`);
    }
  }

  return true;
}
// Validates chronological sorting order for date column values
validateDateSorting(values: string[], order = 'desc', parseDate: (value: string) => Date): boolean {
  for (let i = 0; i < values.length - 1; i++) {
    const current = parseDate(values[i]).getTime();
    const next = parseDate(values[i + 1]).getTime();

    if (order === 'desc' && current < next) {
      throw new Error(`Sorting failed at index ${i}: ${values[i]} < ${values[i + 1]}`);
    }
    if (order === 'asc' && current > next) {
      throw new Error(`Sorting failed at index ${i}: ${values[i]} < ${values[i + 1]}`);
    }
  }

  return true;
}
}

