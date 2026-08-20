// ============================================================
// e-Uparjan Sprint 2B — ScheduleTable
// ============================================================

import React, { useState, useMemo } from 'react';
import { Search, Filter, X } from 'lucide-react';
import { StatusBadge }  from '../StatusBadge';
import { Select }       from '@/components/ui/Select';
import { cn }           from '@/utils/helpers';
import type { ScheduleEntry } from '@/data/scheduleMockData';
import {
  SCHEDULE_DISTRICTS, SCHEDULE_CROPS,
  SCHEDULE_CENTRES,   SCHEDULE_DATES, SCHEDULE_STATUSES,
} from '@/data/scheduleMockData';

interface Props {
  entries:       ScheduleEntry[];
  selectedId?:   string;
  onSelectEntry: (entry: ScheduleEntry) => void;
  className?:    string;
}

export const ScheduleTable: React.FC<Props> = ({ entries, selectedId, onSelectEntry, className }) => {
  const [search,      setSearch]      = useState('');
  const [district,    setDistrict]    = useState('');
  const [centre,      setCentre]      = useState('');
  const [date,        setDate]        = useState('');
  const [status,      setStatus]      = useState('');
  const [crop,        setCrop]        = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => entries.filter((e) => {
    const q = search.toLowerCase();
    const matchSearch   = !search   || [e.farmerName, e.registrationId, e.assignedCentre, e.district].some((v) => v.toLowerCase().includes(q));
    const matchDistrict = !district || e.district === district;
    const matchCentre   = !centre   || e.assignedCentre === centre;
    const matchDate     = !date     || e.procurementDate === date;
    const matchStatus   = !status   || e.status === status;
    const matchCrop     = !crop     || e.crop === crop;
    return matchSearch && matchDistrict && matchCentre && matchDate && matchStatus && matchCrop;
  }), [entries, search, district, centre, date, status, crop]);

  const hasFilters = !!(district || centre || date || status || crop);
  const clearAll   = () => { setSearch(''); setDistrict(''); setCentre(''); setDate(''); setStatus(''); setCrop(''); };

  return (
    <div className={cn('bg-white border border-gov-gray-200 shadow-sm', className)}>
      {/* Header */}
      <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-gov-gray-200 bg-gov-gray-50 flex-wrap gap-y-2">
        <div>
          <h2 className="text-sm font-bold text-gov-blue-800">Generated Schedule</h2>
          <p className="text-xs text-gov-gray-500 mt-0.5">{filtered.length} of {entries.length} entries{selectedId ? ' — click a row to view details' : ''}</p>
        </div>
        <div className="flex items-center gap-2">
          <button type="button" onClick={() => setShowFilters(!showFilters)}
            className={cn('flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded border transition-colors',
              showFilters ? 'bg-gov-blue-700 text-white border-gov-blue-800' : 'bg-white text-gov-gray-700 border-gov-gray-300 hover:bg-gov-gray-50')}>
            <Filter size={13} aria-hidden="true" />
            Filters{hasFilters ? ' (active)' : ''}
          </button>
          {hasFilters && (
            <button type="button" onClick={clearAll} className="flex items-center gap-1 text-xs text-red-600 hover:underline">
              <X size={12} aria-hidden="true" />Clear
            </button>
          )}
        </div>
      </div>

      {/* Search */}
      <div className="px-5 py-3 border-b border-gov-gray-200">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gov-gray-400" aria-hidden="true" />
          <input type="search" placeholder="Search by farmer name, registration ID, centre, district..."
            value={search} onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-sm border border-gov-gray-300 rounded focus:outline-none focus:border-gov-blue-500 focus:ring-2 focus:ring-gov-blue-500 focus:ring-opacity-20"
            aria-label="Search schedule" />
        </div>
        {showFilters && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 mt-3">
            <Select label="" options={SCHEDULE_DISTRICTS} value={district} placeholder="All Districts"  onChange={(e) => setDistrict(e.target.value)} />
            <Select label="" options={SCHEDULE_CENTRES}  value={centre}   placeholder="All Centres"    onChange={(e) => setCentre(e.target.value)} />
            <Select label="" options={SCHEDULE_DATES}    value={date}     placeholder="All Dates"      onChange={(e) => setDate(e.target.value)} />
            <Select label="" options={SCHEDULE_STATUSES} value={status}   placeholder="All Statuses"   onChange={(e) => setStatus(e.target.value)} />
            <Select label="" options={SCHEDULE_CROPS}    value={crop}     placeholder="All Crops"      onChange={(e) => setCrop(e.target.value)} />
          </div>
        )}
      </div>

      {/* Table */}
      {filtered.length === 0 ? (
        <div className="py-12 text-center text-sm text-gov-gray-400">No schedule entries match the current filters.</div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-sm" aria-label="Generated procurement schedule">
            <thead>
              <tr className="border-b border-gov-gray-200 bg-gov-gray-50">
                {['Reg. ID','Farmer Name','District','Crop','Qty (MT)','Preferred Centre','Assigned Centre','Date','Window','Status'].map((h) => (
                  <th key={h} scope="col" className="px-4 py-3 text-left text-xs font-semibold text-gov-gray-600 uppercase tracking-wider whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gov-gray-100">
              {filtered.map((entry) => {
                const isSelected = selectedId === entry.id;
                const diffCentre = entry.preferredCentre !== entry.assignedCentre;
                return (
                  <tr key={entry.id} onClick={() => onSelectEntry(entry)}
                    className={cn('cursor-pointer transition-colors', isSelected ? 'bg-gov-blue-50 border-l-4 border-gov-blue-500' : 'hover:bg-gov-gray-50')}
                    tabIndex={0} role="row" aria-selected={isSelected}
                    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') onSelectEntry(entry); }}>
                    <td className="px-4 py-3"><span className="font-mono text-xs text-gov-blue-600 bg-gov-blue-50 px-1.5 py-0.5 rounded whitespace-nowrap">{entry.registrationId}</span></td>
                    <td className="px-4 py-3 text-xs font-medium text-gov-gray-800 whitespace-nowrap">{entry.farmerName}</td>
                    <td className="px-4 py-3 text-xs text-gov-gray-600 whitespace-nowrap">{entry.district}</td>
                    <td className="px-4 py-3 text-xs text-gov-gray-700 whitespace-nowrap">{entry.crop}</td>
                    <td className="px-4 py-3 text-xs text-gov-gray-700 text-right tabular-nums whitespace-nowrap">{entry.estimatedQtyMT}</td>
                    <td className="px-4 py-3 text-xs text-gov-gray-600 max-w-[140px] truncate">{entry.preferredCentre}</td>
                    <td className="px-4 py-3 text-xs max-w-[140px] truncate">
                      <span className={diffCentre ? 'text-amber-700 font-medium' : 'text-gov-gray-800'}>{entry.assignedCentre}</span>
                    </td>
                    <td className="px-4 py-3 text-xs text-gov-gray-700 whitespace-nowrap">{entry.procurementDate}</td>
                    <td className="px-4 py-3 text-xs text-gov-gray-600 whitespace-nowrap">{entry.reportingWindow}</td>
                    <td className="px-4 py-3 whitespace-nowrap"><StatusBadge status={entry.status as string} /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};
