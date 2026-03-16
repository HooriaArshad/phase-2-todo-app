interface FilterBarProps {
  statusFilter: string;
  onStatusChange: (status: string) => void;
}

export const FilterBar = ({ statusFilter, onStatusChange }: FilterBarProps) => {
  return (
    <div className="flex flex-wrap items-center gap-4 p-4 bg-gray-800/50 backdrop-blur-lg rounded-xl border border-gray-700">
      <div>
        <label htmlFor="status" className="block text-sm font-medium text-gray-300 mb-1">
          Filter by Status
        </label>
        <select
          id="status"
          value={statusFilter}
          onChange={(e) => onStatusChange(e.target.value)}
          className="px-4 py-2 bg-gray-600/50 border border-gray-500 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        >
          <option value="all">All Tasks</option>
          <option value="pending">Pending</option>
          <option value="completed">Completed</option>
        </select>
      </div>
    </div>
  );
};