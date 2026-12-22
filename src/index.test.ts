import assert from 'node:assert/strict';
import { test } from 'node:test';
import { parseCSVToJSON, selectLatestSources, type CalendarSource } from './index.js';

const source = (title: string, extra: Partial<CalendarSource> = {}): CalendarSource => ({
  year: 2025,
  title,
  url: '',
  isGoogle: false,
  isRevised: false,
  ...extra,
});

function csv(days: number): string {
  const rows = Array.from({ length: days }, (_, i) => {
    const date = new Date(Date.UTC(2025, 0, 1 + i));
    const ymd = date.toISOString().slice(0, 10).replace(/-/g, '');
    return `${ymd},${'日一二三四五六'[date.getUTCDay()]},0,`;
  });
  return ['西元日期,星期,是否放假,備註', ...rows].join('\n');
}

test('修正版優先，且取日期最新者，排除 Google 版', () => {
  const picked = selectLatestSources([
    source('114年(1141020更新)', { isRevised: true }),
    source('114年(1140601更新)', { isRevised: true }),
    source('114年'),
    source('114年_Google(1141231更新)', { isRevised: true, isGoogle: true }),
    source('115年', { year: 2026 }),
  ]);
  assert.deepEqual(
    picked.map(s => s.title),
    ['115年', '114年(1141020更新)']
  );
});

test('完整年度可解析，殘缺或欄位錯誤的資料會丟出錯誤', () => {
  assert.equal(parseCSVToJSON(csv(365), source('114年')).length, 12);
  assert.throws(() => parseCSVToJSON(csv(364), source('114年')));
  assert.throws(() => parseCSVToJSON(csv(365).replace('西元日期', '改名'), source('114年')));
});
