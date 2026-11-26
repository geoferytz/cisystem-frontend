import { Injectable } from '@angular/core';
import type { Cell, SheetData } from 'write-excel-file/browser';

export type ExcelColumn = {
  header: string;
  /** 'l' | 'r' | 'c'; defaults left. */
  align?: 'l' | 'r' | 'c';
  /** Show values as "TSH 30,000" while keeping them real numbers for Excel formulas. */
  money?: boolean;
};

export type ExcelTable = {
  title?: string;
  columns: ExcelColumn[];
  rows: (string | number | null | undefined)[][];
};

const MONEY_FORMAT = '"TSH "#,##0';
const BRAND = '#BE185D';
const HEADER_BG = '#F1F5F9';
const BORDER = '#CBD5E1';

/**
 * Downloads a report as a real .xlsx workbook (same shape as ReportPrintService):
 * brand header, metadata, summary rows, one or more tables.
 * The library is imported lazily so it stays out of the initial bundle.
 */
@Injectable({ providedIn: 'root' })
export class ExcelExportService {

  async download(opts: {
    title: string;
    fileName?: string;
    meta?: { label: string; value: string }[];
    summary?: { label: string; value: string }[];
    tables: ExcelTable[];
  }): Promise<void> {
    const { default: writeXlsxFile } = await import('write-excel-file/browser');

    const data: SheetData = [];
    data.push([{ type: String, value: 'GYLA COSMETICS', fontWeight: 'bold', fontSize: 14, textColor: BRAND }]);
    data.push([{ type: String, value: 'Your Beauty, Our Duty', fontStyle: 'italic', textColor: '#64748B', fontSize: 10 }]);
    data.push([{ type: String, value: opts.title.toUpperCase(), fontWeight: 'bold', fontSize: 12 }]);
    data.push([]);

    for (const m of opts.meta ?? []) {
      data.push([
        { type: String, value: `${m.label}:`, fontWeight: 'bold', textColor: '#64748B' },
        { type: String, value: m.value }
      ]);
    }
    if (opts.meta?.length) data.push([]);

    for (const s of opts.summary ?? []) {
      data.push([
        { type: String, value: s.label, textColor: '#64748B' },
        { type: String, value: s.value, fontWeight: 'bold' }
      ]);
    }
    if (opts.summary?.length) data.push([]);

    for (const t of opts.tables) {
      if (t.title) {
        data.push([{ type: String, value: t.title, fontWeight: 'bold', textColor: BRAND }]);
      }
      data.push(t.columns.map(c => ({
        type: String,
        value: c.header,
        fontWeight: 'bold' as const,
        backgroundColor: HEADER_BG,
        bottomBorderStyle: 'medium' as const,
        bottomBorderColor: BORDER,
        align: this.align(c)
      })));
      for (const r of t.rows) {
        data.push(r.map((v, i) => this.cell(v, t.columns[i])));
      }
      data.push([]);
    }

    data.push([
      { type: String, value: `Generated: ${new Date().toLocaleString('en-GB')}`, fontSize: 9, textColor: '#94A3B8' },
      { type: String, value: 'CISYSTEM', fontSize: 9, textColor: '#94A3B8' }
    ]);

    await writeXlsxFile(data, {
      sheet: 'Report',
      columns: this.widths(opts.tables)
    }).toFile(opts.fileName ?? `${this.slug(opts.title)}.xlsx`);
  }

  private cell(v: string | number | null | undefined, col?: ExcelColumn): Cell {
    const base = { align: this.align(col) };
    if (v == null || v === '') return null;
    if (typeof v === 'number') {
      return { type: Number, value: v, format: col?.money ? MONEY_FORMAT : undefined, ...base };
    }
    return { type: String, value: String(v), ...base };
  }

  private align(col?: ExcelColumn): 'left' | 'right' | 'center' {
    return col?.align === 'r' ? 'right' : col?.align === 'c' ? 'center' : 'left';
  }

  private widths(tables: ExcelTable[]): { width: number }[] {
    const count = Math.max(...tables.map(t => t.columns.length), 1);
    const widths: { width: number }[] = [];
    for (let i = 0; i < count; i++) {
      let w = 10;
      for (const t of tables) {
        const c = t.columns[i];
        if (!c) continue;
        w = Math.max(w, c.header.length + 2);
        for (const r of t.rows) {
          const v = r[i];
          let len = String(v ?? '').length;
          if (typeof v === 'number' && c.money) len = Math.round(v).toLocaleString('en-US').length + 4;
          w = Math.max(w, len + 2);
        }
      }
      widths.push({ width: Math.min(w, 50) });
    }
    return widths;
  }

  private slug(title: string): string {
    const stamp = new Date().toISOString().slice(0, 10);
    return `${title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}-${stamp}`;
  }
}
