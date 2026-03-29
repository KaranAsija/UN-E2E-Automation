import { test, expect } from '@playwright/test';
import { DashboardPage } from '../../pages/DashboardPage';
import { PomManager } from '../pages/PomManager';
import { validateDateSorting, validateStringSorting } from '../utils/sortUtils';

test.describe('Dashboard page', () => {
  let dashboardPage!: DashboardPage;
  test.beforeEach(async ({ page }) => {
    const pom = new PomManager(page);
    dashboardPage = pom.dashboardPage;
    await dashboardPage.navigateToDashboardPage();
  });
  test('Verify dashboard page is accessible and logs table is visible', async () => {
    await expect(dashboardPage.page).toHaveURL('/dashboard');
    await expect(dashboardPage.logsTable).toBeVisible();
  });
  test.only('Verify all filters are visible', async () => {
    await expect(dashboardPage.startDateFilter).toBeVisible();
    await expect(dashboardPage.endDateFilter).toBeVisible();
    await expect(dashboardPage.serviceFilter).toBeVisible();
    await expect(dashboardPage.statusFilter).toBeVisible();
    await expect(dashboardPage.destinationFilter).toBeVisible();
    await expect(dashboardPage.attemptsFilter).toBeVisible();
  });
  test('Verify initially 10 records are visible', async () => {
    expect(await dashboardPage.getRowsCount()).toBe(10);
  });
  test('Verify that pagination works correctly', async () => {
    await dashboardPage.changePaginationSize(dashboardPage.paginationLimit25);
    expect(await dashboardPage.getRowsCount()).toBe(25);
    await dashboardPage.changePaginationSize(dashboardPage.paginationLimit50);
    expect(await dashboardPage.getRowsCount()).toBe(50);
    await dashboardPage.changePaginationSize(dashboardPage.paginationLimit100);
    expect(await dashboardPage.getRowsCount()).toBe(100);
  });
  test('Verify that table contain all expected headers', async () => {
    const headers = await dashboardPage.getTableHeaders();
    expect(headers).toEqual(['S. No', 'Date', 'Service', 'Destination', 'Status', 'Attempts']);
  });
  test('Verify that service filter works correctly for sms service', async () => {
    await dashboardPage.applyFilter(dashboardPage.serviceFilter, 'sms');
    const serviceColumn = await dashboardPage.getInvalidColumnValues(dashboardPage.serviceColumn, 'sms');
    expect(serviceColumn.length).toBe(0);
  });
  test('Verify that service filter works correctly for email service', async () => {
    await dashboardPage.applyFilter(dashboardPage.serviceFilter, 'email');
    const serviceColumn = await dashboardPage.getInvalidColumnValues(dashboardPage.serviceColumn, 'email');
    expect(serviceColumn.length).toBe(0);
  });
  test('Verify that service filter works correctly for slack service', async () => {
    await dashboardPage.applyFilter(dashboardPage.serviceFilter, 'slack');
    const serviceColumn = await dashboardPage.getInvalidColumnValues(dashboardPage.serviceColumn, 'slack');
    expect(serviceColumn.length).toBe(0);
  });

  test('Verify that status filter works correctly when applied for sent', async () => {
    await dashboardPage.applyFilter(dashboardPage.statusFilter, 'sent');
    const statusColumn = await dashboardPage.getInvalidColumnValues(dashboardPage.statusColumn, 'sent');
    expect(statusColumn.length).toBe(0);
  });
  test('Verify that status filter works correctly when applied for failed', async () => {
    await dashboardPage.applyFilter(dashboardPage.statusFilter, 'failed');
    const statusColumn = await dashboardPage.getInvalidColumnValues(dashboardPage.statusColumn, 'failed');
    expect(statusColumn.length).toBe(0);
  });
  test('Verify status filter works correctly when Pending filter applied', async () => {
    await dashboardPage.applyFilter(dashboardPage.statusFilter, 'pending');
    const statusColumn = await dashboardPage.getInvalidColumnValues(dashboardPage.statusColumn, 'pending');
    expect(statusColumn.length).toBe(0);
  });
  test('Verify destination filter works correctly by email destination', async () => {
    await dashboardPage.applyFilter(dashboardPage.destinationFilter, 'karanasija');
    const destinationColumn = await dashboardPage.getInvalidDestinationValues('karanasija');
    expect(destinationColumn.length).toBe(0);
  });
  test('Verify attempts filter works correctly when attempts is filtered by 0', async () => {
    await dashboardPage.applyFilter(dashboardPage.attemptsFilter, '0');
    const attemptsColumn = await dashboardPage.getInvalidColumnValues(dashboardPage.attemptsColumn, '0');
    expect(attemptsColumn.length).toBe(0);
  });
  test('Verify attempts filter works correctly when attempts is filtered by 1', async () => {
    await dashboardPage.applyFilter(dashboardPage.attemptsFilter, '1');
    const attemptsColumn = await dashboardPage.getInvalidColumnValues(dashboardPage.attemptsColumn, '1');
    expect(attemptsColumn.length).toBe(0);
  });
  test('Verify attempts filter works correctly when attempts is filtered by 2', async () => {
    await dashboardPage.applyFilter(dashboardPage.attemptsFilter, '2');
    const attemptsColumn = await dashboardPage.getInvalidColumnValues(dashboardPage.attemptsColumn, '2');
    expect(attemptsColumn.length).toBe(0);
  });
  test('Verify attempts filter works correctly when attempts is filtered by 3', async () => {
    await dashboardPage.applyFilter(dashboardPage.attemptsFilter, '3');
    const attemptsColumn = await dashboardPage.getInvalidColumnValues(dashboardPage.attemptsColumn, '3');
    expect(attemptsColumn.length).toBe(0);
  });
  test('Verify correct logs are displayed when status and service filter are applied', async () => {
    await dashboardPage.applyFilter(dashboardPage.serviceFilter, 'email');
    await dashboardPage.applyFilter(dashboardPage.statusFilter, 'sent');
    const serviceCols = await dashboardPage.getInvalidColumnValues(dashboardPage.serviceColumn, 'email');
    const statusCols = await dashboardPage.getInvalidColumnValues(dashboardPage.statusColumn, 'sent');
    expect(serviceCols.length).toBe(0);
    expect(statusCols.length).toBe(0);
  });
  test('Verify correct logs are displayed when status and destination filter are applied', async () => {
    await dashboardPage.applyFilter(dashboardPage.statusFilter, 'sent');
    await dashboardPage.applyFilter(dashboardPage.destinationFilter, 'karan');
    const statusCols = await dashboardPage.getInvalidColumnValues(dashboardPage.statusColumn, 'sent');
    const destinationCols = await dashboardPage.getInvalidDestinationValues('karan');
    expect(statusCols.length).toBe(0);
    expect(destinationCols.length).toBe(0);
  });
  test('Verify correct logs are displayed when destination and attempts filter are applied', async () => {
    await dashboardPage.applyFilter(dashboardPage.destinationFilter, 'karan');
    await dashboardPage.applyFilter(dashboardPage.attemptsFilter, '1');
    const destinationCols = await dashboardPage.getInvalidDestinationValues('karan');
    const attemptsCols = await dashboardPage.getInvalidColumnValues(dashboardPage.attemptsColumn, '1');
    expect(destinationCols.length).toBe(0);
    expect(attemptsCols.length).toBe(0);
  });
  test('Verify the logs when all filters are applied', async () => {
    await dashboardPage.applyFilter(dashboardPage.serviceFilter, 'email');
    await dashboardPage.applyFilter(dashboardPage.statusFilter, 'sent');
    await dashboardPage.applyFilter(dashboardPage.destinationFilter, 'karanasija');
    await dashboardPage.applyFilter(dashboardPage.attemptsFilter, '1');
    const serviceCols = await dashboardPage.getInvalidColumnValues(dashboardPage.serviceColumn, 'email');
    const statusCols = await dashboardPage.getInvalidColumnValues(dashboardPage.statusColumn, 'sent');
    const destinationCols = await dashboardPage.getInvalidDestinationValues('karanasija');
    const attemptsCols = await dashboardPage.getInvalidColumnValues(dashboardPage.attemptsColumn, '1');
    expect(serviceCols.length).toBe(0);
    expect(statusCols.length).toBe(0);
    expect(destinationCols.length).toBe(0);
    expect(attemptsCols.length).toBe(0);
  });
  test.skip('Verify Date sorting by descending order @bug', async () => {
    await dashboardPage.changePaginationSize(dashboardPage.paginationLimit100);
    await dashboardPage.applySort(dashboardPage.dateSort);
    await dashboardPage.applySort(dashboardPage.dateSort);
    const values = await dashboardPage.getColumnValues(dashboardPage.dateColumn);
    const isSorted = validateDateSorting(values, 'desc', dashboardPage.parseDate.bind(dashboardPage));
    expect(isSorted).toBeTruthy();
  });
  test.skip('Verify Date sorting by ascending order @bug', async () => {
    await dashboardPage.changePaginationSize(dashboardPage.paginationLimit100);
    await dashboardPage.applySort(dashboardPage.dateSort);
    const values = await dashboardPage.getColumnValues(dashboardPage.dateColumn);
    const isSorted = validateDateSorting(values, 'asc', dashboardPage.parseDate.bind(dashboardPage));
    expect(isSorted).toBeTruthy();
  });
  test('Verify Status sorting by descending order', async () => {
    await dashboardPage.applySort(dashboardPage.statusSort);
    await dashboardPage.applySort(dashboardPage.statusSort);
    await dashboardPage.changePaginationSize(dashboardPage.paginationLimit100);
    const values = await dashboardPage.getColumnValues(dashboardPage.statusColumn);
    const isSorted = validateStringSorting(values, 'desc');
    expect(isSorted).toBeTruthy();
  });
  test('Verify status sorting by ascending order', async () => {
    await dashboardPage.changePaginationSize(dashboardPage.paginationLimit100);
    await dashboardPage.applySort(dashboardPage.statusSort);
    const values = await dashboardPage.getColumnValues(dashboardPage.statusColumn);
    const isSorted = validateStringSorting(values, 'asc');
    expect(isSorted).toBeTruthy();
  });
  test('Verify service sorting by descending order', async () => {
    await dashboardPage.changePaginationSize(dashboardPage.paginationLimit100);
    await dashboardPage.applySort(dashboardPage.serviceSort);
    await dashboardPage.applySort(dashboardPage.serviceSort);
    const values = await dashboardPage.getColumnValues(dashboardPage.serviceColumn);
    const isSorted = validateStringSorting(values, 'desc');
    expect(isSorted).toBeTruthy();
  });
  test('Verify service sorting by ascending order', async () => {
    await dashboardPage.changePaginationSize(dashboardPage.paginationLimit100);
    await dashboardPage.applySort(dashboardPage.serviceSort);
    const values = await dashboardPage.getColumnValues(dashboardPage.serviceColumn);
    const isSorted = validateStringSorting(values, 'asc');
    expect(isSorted).toBeTruthy();
  });
  test('Verify invalid service filter does not break the UI', async () => {
    await dashboardPage.applyFilter(dashboardPage.serviceFilter, '@@');
    expect(dashboardPage.logsRows).toHaveText('No Data Found');
  });
  test('Verify invalid status filter does not break the UI', async () => {
    await dashboardPage.applyFilter(dashboardPage.statusFilter, '@@');
    expect(dashboardPage.logsRows).toHaveText('No Data Found');
  });
  test('Verify invalid attempts filter does not break the UI', async () => {
    await dashboardPage.applyFilter(dashboardPage.attemptsFilter, '@@');
    expect(dashboardPage.logsRows).toHaveText('No Data Found');
  });
  test('Verify invalid destination filter does not break the UI', async () => {
    await dashboardPage.applyFilter(dashboardPage.destinationFilter, '@@');
    expect(dashboardPage.logsRows).toHaveText('No Data Found');
  });
  // test('Verify no records are shown for non existent service', async() => {
  //     await dashboardPage.applyFilter(dashboardPage.serviceFilter, 'abcd');
  //     await dashboardPage.waitForTableToLoad();
  //     expect(dashboardPage.logsRows).toHaveText('No Data Found');
  // });
  // test('Verify no records are shown for non existent status', async() => {
  //     await dashboardPage.applyFilter(dashboardPage.statusFilter, 'abcd');
  //     await dashboardPage.waitForTableToLoad();
  //     expect(dashboardPage.logsRows).toHaveText('No Data Found');
  // });
  // test('Verify empty service filter should show the default logs', async() => {
  //     await dashboardPage.applyFilter(dashboardPage.serviceFilter, "  ");
  //     await dashboardPage.waitForTableToLoad();
  //     expect(dashboardPage.logsRows.first())
  // });
  test('Verify that previous button should be disabled on the first page and the next button should be disabled on the last page for the pagination table', async () => {
    expect(dashboardPage.previousPage).toBeDisabled();
    await dashboardPage.changePaginationSize(dashboardPage.paginationLimit100);
    await dashboardPage.goToLastPage();
    expect(dashboardPage.nextPage).toBeDisabled();
  });
});
