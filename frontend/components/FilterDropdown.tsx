interface FilterDropdownProps {
  statusFilter: string;
  setStatusFilter: (filter: string) => void;
}

export const FilterDropdown = ({ statusFilter, setStatusFilter }: FilterDropdownProps) => {
  return (
    <div>
      <label htmlFor="status-filter" className="block text-sm font-medium text-gray-700 mb-1">
        Status
      </label>
      <select
        id="status-filter"
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value)}
        className="w-full md:w-48 px-4 py-2 bg-white border border-red-300 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500"
      >
        <option value="all">All Tasks</option>
        <option value="pending">Pending</option>
        <option value="completed">Completed</option>
      </select>
    </div>
  );
};