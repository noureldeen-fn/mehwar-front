'use client';

import * as React from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Download,
  Eye,
  Search,
} from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Button } from './button';
import { Input } from './input';
import { cn } from '@/lib/utils';

export interface ColumnDef<T> {
  id: string;
  header: string;
  accessorKey?: keyof T;
  cell?: (item: T) => React.ReactNode;
  sortable?: boolean;
  numeric?: boolean;
  enableHiding?: boolean;
}

export interface DataTableProps<T> {
  columns: ColumnDef<T>[];
  data: T[];
  searchPlaceholder?: string;
  searchKey?: keyof T;
  hasMore?: boolean;
  onNextPage?: () => void;
  onPrevPage?: () => void;
  canPrevPage?: boolean;
  canNextPage?: boolean;
  pageIndex?: number;
  pageSize?: number;
  totalRecords?: number;
  onPageSizeChange?: (size: number) => void;
  filenamePrefix?: string;
  className?: string;
}

/**
 * Client-side CSV Exporter with UTF-8 BOM for flawless Arabic Excel rendering.
 */
function exportToCsv<T>(columns: ColumnDef<T>[], data: T[], filename: string) {
  const visibleCols = columns;
  const headers = visibleCols.map((c) => `"${c.header.replace(/"/g, '""')}"`).join(',');

  const rows = data.map((item) => {
    return visibleCols
      .map((col) => {
        let val: unknown = '';
        if (col.accessorKey) {
          val = item[col.accessorKey];
        }
        if (val === null || val === undefined) {
          val = '';
        }
        const stringVal = String(val).replace(/"/g, '""');
        return `"${stringVal}"`;
      })
      .join(',');
  });

  // Prepend UTF-8 BOM (\uFEFF)
  const csvContent = '\uFEFF' + [headers, ...rows].join('\r\n');
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}-${new Date().toISOString().slice(0, 10)}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Responsive Data Table
 * 
 * Strict enterprise rules:
 * 1. Full tabular desktop view (md: 768px+).
 * 2. Mobile cards view (< 768px).
 * 3. Tabular numbers on numeric fields.
 * 4. UTF-8 BOM CSV export.
 * 5. Column visibility chooser.
 */
export function DataTable<T extends Record<string, unknown>>({
  columns,
  data,
  searchPlaceholder,
  searchKey,
  onNextPage,
  onPrevPage,
  canPrevPage = false,
  canNextPage = false,
  pageIndex = 1,
  pageSize = 10,
  totalRecords,
  filenamePrefix = 'mehwar-export',
  className,
}: DataTableProps<T>) {
  const t = useTranslations('ui.dataTable');

  // Search filter state
  const [searchQuery, setSearchQuery] = React.useState('');

  // Sort state
  const [sortCol, setSortCol] = React.useState<string | null>(null);
  const [sortDir, setSortDir] = React.useState<'asc' | 'desc'>('asc');

  // Column visibility state
  const [columnVisibility, setColumnVisibility] = React.useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = {};
    columns.forEach((col) => {
      initial[col.id] = true;
    });
    return initial;
  });

  const [showColMenu, setShowColMenu] = React.useState(false);
  const colMenuRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (colMenuRef.current && !colMenuRef.current.contains(e.target as Node)) {
        setShowColMenu(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Filtered and sorted data
  const filteredData = React.useMemo(() => {
    let result = [...data];

    // Search query filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result.filter((item) => {
        if (searchKey && item[searchKey] !== undefined) {
          return String(item[searchKey]).toLowerCase().includes(q);
        }
        return Object.values(item).some((val) =>
          String(val).toLowerCase().includes(q)
        );
      });
    }

    // Sorting
    if (sortCol) {
      const colDef = columns.find((c) => c.id === sortCol);
      if (colDef && colDef.accessorKey) {
        const key = colDef.accessorKey;
        result.sort((a, b) => {
          const valA = a[key];
          const valB = b[key];
          if (valA === valB) return 0;
          if (valA === null || valA === undefined) return 1;
          if (valB === null || valB === undefined) return -1;

          if (typeof valA === 'number' && typeof valB === 'number') {
            return sortDir === 'asc' ? valA - valB : valB - valA;
          }

          return sortDir === 'asc'
            ? String(valA).localeCompare(String(valB))
            : String(valB).localeCompare(String(valA));
        });
      }
    }

    return result;
  }, [data, searchQuery, searchKey, sortCol, sortDir, columns]);

  const visibleColumns = React.useMemo(
    () => columns.filter((col) => columnVisibility[col.id] !== false),
    [columns, columnVisibility]
  );

  const toggleSort = (colId: string) => {
    if (sortCol === colId) {
      if (sortDir === 'asc') {
        setSortDir('desc');
      } else {
        setSortCol(null);
        setSortDir('asc');
      }
    } else {
      setSortCol(colId);
      setSortDir('asc');
    }
  };

  const handleExport = () => {
    exportToCsv(visibleColumns, filteredData, filenamePrefix);
  };

  const fromRecord = totalRecords ? (pageIndex - 1) * pageSize + 1 : 1;
  const toRecord = totalRecords
    ? Math.min(pageIndex * pageSize, totalRecords)
    : filteredData.length;

  return (
    <div className={cn('w-full space-y-4', className)}>
      {/* Table Toolbar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
        {/* Search Filter Input */}
        <div className="relative flex-1 max-w-sm">
          <Search
            className="absolute start-3.5 top-1/2 -translate-y-1/2 size-4 text-ink-soft opacity-60"
            strokeWidth={1.5}
          />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={searchPlaceholder || t('searchPlaceholder')}
            className="ps-10"
          />
        </div>

        {/* Toolbar Actions */}
        <div className="flex items-center gap-2 self-end sm:self-auto">
          {/* Column Chooser */}
          <div ref={colMenuRef} className="relative">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setShowColMenu((prev) => !prev)}
              className="gap-1.5"
            >
              <Eye className="size-4" strokeWidth={1.5} />
              <span className="hidden sm:inline">{t('columns')}</span>
            </Button>

            {showColMenu && (
              <div className="absolute end-0 top-11 z-40 w-48 rounded-[10px] border border-line bg-surface p-2 shadow-token animate-in fade-in-80">
                <div className="text-xs font-semibold text-ink-soft mb-2 px-1">
                  {t('columns')}
                </div>
                <div className="space-y-1">
                  {columns.map((col) => (
                    <label
                      key={col.id}
                      className="flex items-center gap-2 px-2 py-1.5 text-xs text-ink hover:bg-ivory rounded-[6px] cursor-pointer select-none"
                    >
                      <input
                        type="checkbox"
                        checked={columnVisibility[col.id] !== false}
                        disabled={col.enableHiding === false}
                        onChange={(e) =>
                          setColumnVisibility((prev) => ({
                            ...prev,
                            [col.id]: e.target.checked,
                          }))
                        }
                        className="rounded border-line text-primary focus:ring-primary"
                      />
                      <span>{col.header}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Export CSV */}
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleExport}
            className="gap-1.5"
          >
            <Download className="size-4" strokeWidth={1.5} />
            <span className="hidden sm:inline">{t('exportCsv')}</span>
          </Button>
        </div>
      </div>

      {/* Desktop Table View (md: 768px+) */}
      <div className="hidden md:block rounded-[12px] border border-line bg-surface overflow-hidden shadow-token">
        <div className="overflow-x-auto">
          <table className="w-full text-start border-collapse text-sm">
            <thead className="bg-ivory/60 border-b border-line text-xs font-medium text-ink-soft select-none">
              <tr>
                {visibleColumns.map((col) => {
                  const isSorted = sortCol === col.id;
                  return (
                    <th
                      key={col.id}
                      scope="col"
                      className={cn(
                        'px-4 py-3.5 text-start font-semibold',
                        col.numeric && 'text-end',
                        col.sortable && 'cursor-pointer hover:text-ink'
                      )}
                      onClick={() => col.sortable && toggleSort(col.id)}
                    >
                      <div
                        className={cn(
                          'inline-flex items-center gap-1.5',
                          col.numeric && 'justify-end w-full'
                        )}
                      >
                        <span>{col.header}</span>
                        {col.sortable && (
                          <span className="shrink-0 text-ink-soft">
                            {isSorted ? (
                              sortDir === 'asc' ? (
                                <ArrowUp className="size-3.5 text-primary" strokeWidth={1.5} />
                              ) : (
                                <ArrowDown className="size-3.5 text-primary" strokeWidth={1.5} />
                              )
                            ) : (
                              <ArrowUpDown className="size-3.5 opacity-40" strokeWidth={1.5} />
                            )}
                          </span>
                        )}
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-line/60">
              {filteredData.length === 0 ? (
                <tr>
                  <td
                    colSpan={visibleColumns.length}
                    className="px-4 py-12 text-center text-sm text-ink-soft"
                  >
                    {t('noResults')}
                  </td>
                </tr>
              ) : (
                filteredData.map((item, rowIdx) => (
                  <tr
                    key={(item.id as string) || rowIdx}
                    className="hover:bg-ivory/40 transition-colors"
                  >
                    {visibleColumns.map((col) => (
                      <td
                        key={col.id}
                        className={cn(
                          'px-4 py-3.5 text-ink',
                          col.numeric && 'text-end tabular-nums'
                        )}
                      >
                        {col.cell
                          ? col.cell(item)
                          : col.accessorKey
                          ? String(item[col.accessorKey] ?? '')
                          : null}
                      </td>
                    ))}
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Structured Cards View (< md: 768px) */}
      <div className="md:hidden space-y-3">
        {filteredData.length === 0 ? (
          <div className="rounded-[12px] border border-line bg-surface p-8 text-center text-sm text-ink-soft shadow-token">
            {t('noResults')}
          </div>
        ) : (
          filteredData.map((item, rowIdx) => (
            <div
              key={(item.id as string) || rowIdx}
              className="rounded-[12px] border border-line bg-surface p-4 shadow-token space-y-2.5"
            >
              {visibleColumns.map((col) => (
                <div
                  key={col.id}
                  className="flex items-center justify-between text-xs py-1 border-b border-line/40 last:border-b-0"
                >
                  <span className="font-medium text-ink-soft">{col.header}</span>
                  <span className={cn('text-ink font-medium', col.numeric && 'tabular-nums')}>
                    {col.cell
                      ? col.cell(item)
                      : col.accessorKey
                      ? String(item[col.accessorKey] ?? '')
                      : null}
                  </span>
                </div>
              ))}
            </div>
          ))
        )}
      </div>

      {/* Pagination Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 text-xs text-ink-soft">
        <div>
          {totalRecords ? (
            <span>{t('showing', { from: fromRecord, to: toRecord, total: totalRecords })}</span>
          ) : (
            <span>{t('showing', { from: 1, to: filteredData.length, total: filteredData.length })}</span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onPrevPage}
            disabled={!canPrevPage}
            className="gap-1 min-h-[40px] px-3"
          >
            <ChevronLeft className="size-4 rtl:rotate-180" strokeWidth={1.5} />
            <span>{t('prev')}</span>
          </Button>
          <span className="px-2 font-medium text-ink tabular-nums">{pageIndex}</span>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onNextPage}
            disabled={!canNextPage}
            className="gap-1 min-h-[40px] px-3"
          >
            <span>{t('next')}</span>
            <ChevronRight className="size-4 rtl:rotate-180" strokeWidth={1.5} />
          </Button>
        </div>
      </div>
    </div>
  );
}
