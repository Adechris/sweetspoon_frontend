import { useState } from 'react';
import { Calendar, ChevronDown } from 'lucide-react';

export type FilterPeriod = 'day' | 'week' | 'month' | 'custom';

interface DateFilterProps {
    onFilterChange: (period: FilterPeriod, start?: string, end?: string) => void;
    defaultPeriod?: FilterPeriod;
}

const DateFilter = ({ onFilterChange, defaultPeriod = 'month' }: DateFilterProps) => {
    const [period, setPeriod] = useState<FilterPeriod>(defaultPeriod);
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [showCustom, setShowCustom] = useState(false);

    const handlePeriodChange = (p: FilterPeriod) => {
        setPeriod(p);
        if (p !== 'custom') {
            setShowCustom(false);
            onFilterChange(p);
        } else {
            setShowCustom(true);
        }
    };

    const applyCustom = () => {
        if (startDate && endDate) {
            onFilterChange('custom', startDate, endDate);
        }
    };

    return (
        <div className="flex flex-col gap-3">
            <div className="flex items-center flex-wrap gap-2 p-1.5 bg-muted/30 rounded-xl border border-border w-fit">
                {[
                    { id: 'day', label: 'Today' },
                    { id: 'week', label: '7 Days' },
                    { id: 'month', label: '30 Days' },
                    { id: 'custom', label: 'Custom' }
                ].map((item) => (
                    <button
                        key={item.id}
                        onClick={() => handlePeriodChange(item.id as FilterPeriod)}
                        className={`px-4 py-1.5 rounded-lg text-xs font-black uppercase tracking-widest transition-all ${period === item.id
                                ? 'bg-primary text-primary-foreground shadow-sm'
                                : 'text-muted-foreground hover:bg-muted/50'
                            }`}
                    >
                        {item.label}
                    </button>
                ))}
            </div>

            {showCustom && (
                <div className="flex items-center gap-2 p-4 bg-card rounded-2xl border border-border shadow-sm animate-in fade-in slide-in-from-top-1">
                    <div className="flex items-center gap-2">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <input
                            type="date"
                            value={startDate}
                            onChange={(e) => setStartDate(e.target.value)}
                            className="bg-muted/50 border border-border rounded-lg px-3 py-1.5 text-xs font-medium focus:ring-1 focus:ring-primary outline-none"
                        />
                        <span className="text-muted-foreground text-xs font-bold">TO</span>
                        <input
                            type="date"
                            value={endDate}
                            onChange={(e) => setEndDate(e.target.value)}
                            className="bg-muted/50 border border-border rounded-lg px-3 py-1.5 text-xs font-medium focus:ring-1 focus:ring-primary outline-none"
                        />
                    </div>
                    <button
                        onClick={applyCustom}
                        disabled={!startDate || !endDate}
                        className="px-4 py-1.5 rounded-lg gradient-warm text-primary-foreground text-xs font-black uppercase tracking-widest hover:opacity-90 disabled:opacity-50 transition-all ml-2"
                    >
                        Filter
                    </button>
                </div>
            )}
        </div>
    );
};

export default DateFilter;
