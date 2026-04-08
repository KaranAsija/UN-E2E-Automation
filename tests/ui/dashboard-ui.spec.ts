import { test, expect } from '@playwright/test';
import { DashboardPage } from '../../pages/DashboardPage';
import { PomManager } from '../../pages/PomManager';
import { DashboardData } from '../../test-data/ui/dashboard-data';

test.describe('Dashboard page', () => {
  let dashboardPage!: DashboardPage;
  test.beforeEach(async ({ page }) => {
    const pom = new PomManager(page);
    dashboardPage = pom.dashboardPage;
    await dashboardPage.navigateToDashboardPage();
  });
  test('Verify dashboard page is accessible and logs table is visible', async () => {
    await expect(dashboardPage.page).toHaveURL('/dashboard');
    await expect(dashboardPage.logsRows.first(), 'Logs table first row should be visible').toBeVisible();
  });
  test('Verify all filters are visible', async () => {
    await expect(dashboardPage.startDateFilter, 'Start date filter should be visible').toBeVisible();
    await expect(dashboardPage.endDateFilter, 'End date filter should be visible').toBeVisible();
    await expect(dashboardPage.serviceFilter, 'Service filter should be visible').toBeVisible();
    await expect(dashboardPage.statusFilter, 'Status filter should be visible').toBeVisible();
    await expect(dashboardPage.destinationFilter, 'Destination filter should be visible').toBeVisible();
    await expect(dashboardPage.attemptsFilter, 'Attempts filter should be visible').toBeVisible();
  });
  test('Verify initially 10 records are visible', async () => {
    expect(await dashboardPage.getRowsCount(), 'Initial row count should be 10').toBe(10);
  });
  test('Verify that pagination works correctly', async () => {
    await dashboardPage.changePaginationSize(dashboardPage.paginationLimit25);
    expect(await dashboardPage.getRowsCount(), 'Row count should be 25 after selecting pagination 25').toBe(25);
    await dashboardPage.changePaginationSize(dashboardPage.paginationLimit50);
    expect(await dashboardPage.getRowsCount(), 'Row count should be 50 after selecting pagination 50').toBe(50);
    await dashboardPage.changePaginationSize(dashboardPage.paginationLimit100);
    expect(await dashboardPage.getRowsCount(), 'Row count should be 100 after selecting pagination 100').toBe(100);
  });
  test('Verify that table contain all expected headers', async () => {
    const headers = await dashboardPage.getTableHeaders();
    expect(headers, 'Table headers should match expected dashboard headers').toEqual(DashboardData.table.headers);
  });
  test('Verify that previous button should be disabled on the first page and the next button should be disabled on the last page for the pagination table', async () => {
    await expect(dashboardPage.previousPage, 'Previous button should be disabled on first page').toBeDisabled();
    await dashboardPage.changePaginationSize(dashboardPage.paginationLimit100);
    await dashboardPage.goToLastPage();
    await expect(dashboardPage.nextPage, 'Next button should be disabled on last page').toBeDisabled();
  });
  test('Verify that service filter works correctly for sms service', async () => {
    await dashboardPage.applyFilter(dashboardPage.serviceFilter, DashboardData.filters.service.valid[0]);
    const serviceColumn = await dashboardPage.getInvalidColumnValues(dashboardPage.serviceColumn, DashboardData.filters.service.valid[0]);
    expect(serviceColumn.length, 'All rows should contain sms in service column').toBe(0);
  });
  test('Verify that service filter works correctly for email service', async () => {
    await dashboardPage.applyFilter(dashboardPage.serviceFilter, DashboardData.filters.service.valid[1]);
    const serviceColumn = await dashboardPage.getInvalidColumnValues(dashboardPage.serviceColumn, DashboardData.filters.service.valid[1]);
    expect(serviceColumn.length, 'All rows should contain email in service column').toBe(0);
  });
  test('Verify that service filter works correctly for slack service', async () => {
    await dashboardPage.applyFilter(dashboardPage.serviceFilter, DashboardData.filters.service.valid[2]);
    const serviceColumn = await dashboardPage.getInvalidColumnValues(dashboardPage.serviceColumn, DashboardData.filters.service.valid[2]);
    expect(serviceColumn.length, 'All rows should contain slack in service column').toBe(0);
  });

  test('Verify that status filter works correctly when applied for sent', async () => {
    await dashboardPage.applyFilter(dashboardPage.statusFilter, DashboardData.filters.status.valid[0]);
    const statusColumn = await dashboardPage.getInvalidColumnValues(dashboardPage.statusColumn, DashboardData.filters.status.valid[0]);
    expect(statusColumn.length, 'All rows should contain sent in status column').toBe(0);
  });
  test('Verify that status filter works correctly when applied for failed', async () => {
    await dashboardPage.applyFilter(dashboardPage.statusFilter, DashboardData.filters.status.valid[1]);
    const statusColumn = await dashboardPage.getInvalidColumnValues(dashboardPage.statusColumn, DashboardData.filters.status.valid[1]);
    expect(statusColumn.length, 'All rows should contain failed in status column').toBe(0);
  });
  test('Verify status filter works correctly when Pending filter applied', async () => {
    await dashboardPage.applyFilter(dashboardPage.statusFilter, DashboardData.filters.status.valid[2]);
    const statusColumn = await dashboardPage.getInvalidColumnValues(dashboardPage.statusColumn, DashboardData.filters.status.valid[2]);
    expect(statusColumn.length, 'All rows should contain pending in status column').toBe(0);
  });
  test('Verify destination filter works correctly by email destination', async () => {
    await dashboardPage.applyFilter(dashboardPage.destinationFilter, DashboardData.filters.destination.emailDestination);
    const destinationColumn = await dashboardPage.getInvalidDestinationValues(DashboardData.filters.destination.emailDestination);
    expect(destinationColumn.length, 'All rows should contain karanasija in destination column').toBe(0);
  });
  test('Verify attempts filter works correctly when attempts is filtered by 0', async () => {
    await dashboardPage.applyFilter(dashboardPage.attemptsFilter, DashboardData.filters.attempts.valid[0]);
    const attemptsColumn = await dashboardPage.getInvalidColumnValues(dashboardPage.attemptsColumn, DashboardData.filters.attempts.valid[0]);
    expect(attemptsColumn.length, 'All rows should contain 0 in attempts column').toBe(0);
  });
  test('Verify attempts filter works correctly when attempts is filtered by 1', async () => {
    await dashboardPage.applyFilter(dashboardPage.attemptsFilter, DashboardData.filters.attempts.valid[1]);
    const attemptsColumn = await dashboardPage.getInvalidColumnValues(dashboardPage.attemptsColumn, DashboardData.filters.attempts.valid[1]);
    expect(attemptsColumn.length, 'All rows should contain 1 in attempts column').toBe(0);
  });
  test('Verify attempts filter works correctly when attempts is filtered by 2', async () => {
    await dashboardPage.applyFilter(dashboardPage.attemptsFilter, DashboardData.filters.attempts.valid[2]);
    const attemptsColumn = await dashboardPage.getInvalidColumnValues(dashboardPage.attemptsColumn, DashboardData.filters.attempts.valid[2]);
    expect(attemptsColumn.length, 'All rows should contain 2 in attempts column').toBe(0);
  });
  test('Verify attempts filter works correctly when attempts is filtered by 3', async () => {
    await dashboardPage.applyFilter(dashboardPage.attemptsFilter, DashboardData.filters.attempts.valid[3]);
    const attemptsColumn = await dashboardPage.getInvalidColumnValues(dashboardPage.attemptsColumn, DashboardData.filters.attempts.valid[3]);
    expect(attemptsColumn.length, 'All rows should contain 3 in attempts column').toBe(0);
  });
  test('Verify correct logs are displayed when status and service filter are applied', async () => {
    await dashboardPage.applyFilter(dashboardPage.serviceFilter, DashboardData.filters.service.valid[0]);
    await dashboardPage.applyFilter(dashboardPage.statusFilter, DashboardData.filters.status.valid[0]);
    const serviceCols = await dashboardPage.getInvalidColumnValues(dashboardPage.serviceColumn, DashboardData.filters.service.valid[0]);
    const statusCols = await dashboardPage.getInvalidColumnValues(dashboardPage.statusColumn, DashboardData.filters.status.valid[0]);
    expect(serviceCols.length, 'All rows should contain email in service column').toBe(0);
    expect(statusCols.length, 'All rows should contain sent in status column').toBe(0);
  });
  test('Verify correct logs are displayed when status and destination filter are applied', async () => {
    await dashboardPage.applyFilter(dashboardPage.statusFilter, DashboardData.filters.status.valid[0]);
    await dashboardPage.applyFilter(dashboardPage.destinationFilter, DashboardData.filters.destination.emailDestination);
    const statusCols = await dashboardPage.getInvalidColumnValues(dashboardPage.statusColumn, DashboardData.filters.status.valid[0]);
    const destinationCols = await dashboardPage.getInvalidDestinationValues(DashboardData.filters.destination.emailDestination);
    expect(statusCols.length, 'All rows should contain sent in status column').toBe(0);
    expect(destinationCols.length, 'All rows should contain karan in destination column').toBe(0);
  });
  test('Verify correct logs are displayed when destination and attempts filter are applied', async () => {
    await dashboardPage.applyFilter(dashboardPage.destinationFilter, DashboardData.filters.destination.emailDestination);
    await dashboardPage.applyFilter(dashboardPage.attemptsFilter, DashboardData.filters.attempts.valid[1]);
    const destinationCols = await dashboardPage.getInvalidDestinationValues(DashboardData.filters.destination.emailDestination);
    const attemptsCols = await dashboardPage.getInvalidColumnValues(dashboardPage.attemptsColumn, DashboardData.filters.attempts.valid[1]);
    expect(destinationCols.length, 'All rows should contain karan in destination column').toBe(0);
    expect(attemptsCols.length, 'All rows should contain 1 in attempts column').toBe(0);
  });
  test('Verify the logs when all filters are applied', async () => {
    await dashboardPage.applyFilter(dashboardPage.serviceFilter, DashboardData.filters.service.valid[1]);
    await dashboardPage.applyFilter(dashboardPage.statusFilter, DashboardData.filters.status.valid[0]);
    await dashboardPage.applyFilter(dashboardPage.destinationFilter, DashboardData.filters.destination.emailDestination);
    await dashboardPage.applyFilter(dashboardPage.attemptsFilter, DashboardData.filters.attempts.valid[1]);
    const serviceCols = await dashboardPage.getInvalidColumnValues(dashboardPage.serviceColumn, DashboardData.filters.service.valid[1]);
    const statusCols = await dashboardPage.getInvalidColumnValues(dashboardPage.statusColumn, DashboardData.filters.status.valid[0]);
    const destinationCols = await dashboardPage.getInvalidDestinationValues(DashboardData.filters.destination.emailDestination);
    const attemptsCols = await dashboardPage.getInvalidColumnValues(dashboardPage.attemptsColumn, DashboardData.filters.attempts.valid[1]);
    expect(serviceCols.length, 'All rows should contain email in service column').toBe(0);
    expect(statusCols.length, 'All rows should contain sent in status column').toBe(0);
    expect(destinationCols.length, 'All rows should contain karanasija in destination column').toBe(0);
    expect(attemptsCols.length, 'All rows should contain 1 in attempts column').toBe(0);
  });
  test.skip('Verify Date sorting by descending order @bug', async () => {
    await dashboardPage.changePaginationSize(dashboardPage.paginationLimit100);
    await dashboardPage.applySort(dashboardPage.dateSort);
    await dashboardPage.applySort(dashboardPage.dateSort);
    const values = await dashboardPage.getColumnValues(dashboardPage.dateColumn);
    const isSorted = dashboardPage.validateDateSorting(values, 'desc', dashboardPage.parseDate.bind(dashboardPage));
    expect(isSorted, 'Date column should be sorted in descending order').toBeTruthy();
  });
  test.skip('Verify Date sorting by ascending order @bug', async () => {
    await dashboardPage.changePaginationSize(dashboardPage.paginationLimit100);
    await dashboardPage.applySort(dashboardPage.dateSort);
    const values = await dashboardPage.getColumnValues(dashboardPage.dateColumn);
    const isSorted = dashboardPage.validateDateSorting(values, 'asc', dashboardPage.parseDate.bind(dashboardPage));
    expect(isSorted, 'Date column should be sorted in ascending order').toBeTruthy();
  });
  test('Verify Status sorting by descending order', async () => {
    await dashboardPage.applySort(dashboardPage.statusSort);
    await dashboardPage.applySort(dashboardPage.statusSort);
    await dashboardPage.changePaginationSize(dashboardPage.paginationLimit100);
    const values = await dashboardPage.getColumnValues(dashboardPage.statusColumn);
    const isSorted = dashboardPage.validateStringSorting(values, 'desc');
    expect(isSorted, 'Status column should be sorted in descending order').toBeTruthy();
  });
  test('Verify status sorting by ascending order', async () => {
    await dashboardPage.changePaginationSize(dashboardPage.paginationLimit100);
    await dashboardPage.applySort(dashboardPage.statusSort);
    const values = await dashboardPage.getColumnValues(dashboardPage.statusColumn);
    const isSorted = dashboardPage.validateStringSorting(values, 'asc');
    expect(isSorted, 'Status column should be sorted in ascending order').toBeTruthy();
  });
  test('Verify service sorting by descending order', async () => {
    await dashboardPage.changePaginationSize(dashboardPage.paginationLimit100);
    await dashboardPage.applySort(dashboardPage.serviceSort);
    await dashboardPage.applySort(dashboardPage.serviceSort);
    const values = await dashboardPage.getColumnValues(dashboardPage.serviceColumn);
    const isSorted = dashboardPage.validateStringSorting(values, 'desc');
    expect(isSorted, 'Service column should be sorted in descending order').toBeTruthy();
  });
  test('Verify service sorting by ascending order', async () => {
    await dashboardPage.changePaginationSize(dashboardPage.paginationLimit100);
    await dashboardPage.applySort(dashboardPage.serviceSort);
    const values = await dashboardPage.getColumnValues(dashboardPage.serviceColumn);
    const isSorted = dashboardPage.validateStringSorting(values, 'asc');
    expect(isSorted, 'Service column should be sorted in ascending order').toBeTruthy();
  });
  test('Verify invalid service filter does show any records', async () => {
    await dashboardPage.applyFilter(dashboardPage.serviceFilter, DashboardData.filters.service.invalid);
    await expect(dashboardPage.logsRows, 'Service filter should show no data found message').toHaveText('No Data Found');
  });
  test('Verify invalid status filter does not show any records', async () => {
    await dashboardPage.applyFilter(dashboardPage.statusFilter, DashboardData.filters.status.invalid);
    await expect(dashboardPage.logsRows, 'Status filter should show no data found message').toHaveText('No Data Found');
  });
  test('Verify invalid attempts filter does not show any records', async () => {
    await dashboardPage.applyFilter(dashboardPage.attemptsFilter, DashboardData.filters.attempts.invalid);
    await expect(dashboardPage.logsRows, 'Attempts filter should show no data found message').toHaveText('No Data Found');
  });
  test('Verify invalid destination filter does not show any records', async () => {
    await dashboardPage.applyFilter(dashboardPage.destinationFilter, DashboardData.filters.destination.invalid);
    await expect(dashboardPage.logsRows, 'Destination filter should show no data found message').toHaveText('No Data Found');
  });
  
  
});

