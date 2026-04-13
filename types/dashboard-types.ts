export interface DashboardDataSchema {
  filters: {
    service: FilterValues;
    status: FilterValues;
    destination: DestinationFilterValues;
    attempts: AttemptsFilterValues;
  };

  pagination: PaginationValues;

  table: {
    headers: string[];
  };
}

interface FilterValues {
  valid: string[];
  invalid: string;
}

interface DestinationFilterValues {
  emailDestination: string;
  invalid: string;
}

interface AttemptsFilterValues {
  valid: string[];
  invalid: string;
}

interface PaginationValues {
  defaultRows: number;
  rows25: number;
  rows50: number;
  rows100: number;
}