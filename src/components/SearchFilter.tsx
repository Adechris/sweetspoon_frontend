import { useState } from 'react';
import { Search, Filter } from 'lucide-react';

interface SearchFilterProps {
    placeholder?: string;
    onSearch: (query: string) => void;
    filterOptions?: { label: string; value: string }[];
    onFilter?: (value: string) => void;
    activeFilter?: string;
}

const SearchFilter = ({ placeholder = 'Search...', onSearch, filterOptions, onFilter, activeFilter = 'all' }: SearchFilterProps) => {
    const [query, setQuery] = useState('');

    const handleSearch = (value: string) => {
        setQuery(value);
        onSearch(value);
    };

    return (
        <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                    type="text"
                    value={query}
                    onChange={e => handleSearch(e.target.value)}
                    placeholder={placeholder}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-input bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-ring transition-all"
                />
            </div>
            {filterOptions && onFilter && (
                <div className="flex gap-2 overflow-x-auto pb-1">
                    <button
                        onClick={() => onFilter('all')}
                        className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${activeFilter === 'all' ? 'gradient-warm text-primary-foreground' : 'bg-muted text-muted-foreground hover:text-foreground'
                            }`}
                    >
                        <Filter className="w-3.5 h-3.5 inline mr-1" />
                        All
                    </button>
                    {filterOptions.map(opt => (
                        <button
                            key={opt.value}
                            onClick={() => onFilter(opt.value)}
                            className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${activeFilter === opt.value ? 'gradient-warm text-primary-foreground' : 'bg-muted text-muted-foreground hover:text-foreground'
                                }`}
                        >
                            {opt.label}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export default SearchFilter;
