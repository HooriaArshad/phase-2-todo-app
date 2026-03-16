interface SortDropdownProps {
  sort: string;
  setSort: (sort: string) => void;
}

export const SortDropdown = ({ sort, setSort }: SortDropdownProps) => {
  return (
    <div>
      <label htmlFor="sort" className="block text-sm font-medium text-gray-700 mb-1">
        Sort By
      </label>
      <select
        id="sort"
        value={sort}
        onChange={(e) => setSort(e.target.value)}
        className="w-full md:w-48 px-4 py-2 bg-white border border-red-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
      >
        <option value="created">Newest First</option>
        <option value="title">Title (A-Z)</option>
        <option value="status">Status</option>
      </select>
    </div>
  );
};