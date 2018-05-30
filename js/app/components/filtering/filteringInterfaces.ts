export interface Filter {
    name: string;
    isChecked: boolean;
}

export interface CategorizedFilters {
    [key: string]: Filter[];
}
