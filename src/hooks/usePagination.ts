import { useMemo } from 'react';

interface UsePaginationReturn<T> {
    totalPages: number;
    totalItems: number;
    itemsPerPage: number;
    getPageItems: (page: number) => T[];
}

const usePagination = <T,>(items: T[], itemsPerPage: number = 10): UsePaginationReturn<T> => {
    const totalItems = items.length;
    const totalPages = Math.max(1, Math.ceil(totalItems / itemsPerPage));

    const getPageItems = (page: number): T[] => {
        const start = (page - 1) * itemsPerPage;
        return items.slice(start, start + itemsPerPage);
    };

    return {
        totalPages,
        totalItems,
        itemsPerPage,
        getPageItems,
    };
};

export default usePagination;
