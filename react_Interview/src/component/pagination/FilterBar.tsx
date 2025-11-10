import React, { useState } from "react";

type FilterOption = {
  label: string;
  field: string;
  type?: "text" | "select";
  options?: string[];
};

type SortOption = {
  label: string;
  field: string;
};

type FilterProps = {
  filters: FilterOption[];
  sortOptions?: SortOption[];
  onChange: (filters: Record<string, string>, sort: { field: string; order: "asc" | "desc" }) => void;
};

const FilterBar: React.FC<FilterProps> = ({ filters, sortOptions = [], onChange }) => {
  const [values, setValues] = useState<Record<string, string>>({});
  const [sort, setSort] = useState<{ field: string; order: "asc" | "desc" }>({
    field: "",
    order: "asc",
  });

  const handleFilterChange = (field: string, value: string) => {
    const updated = { ...values, [field]: value };
    setValues(updated);
    onChange(updated, sort);
  };

  const handleSortChange = (field: string) => {
    let order: "asc" | "desc" = "asc";
    if (sort.field === field && sort.order === "asc") {
      order = "desc";
    }
    const updatedSort = { field, order };
    setSort(updatedSort);
    onChange(values, updatedSort);
  };

  return (
    <div className="flex flex-wrap items-end gap-4 mb-4 bg-blue-50 p-3 rounded-lg shadow-sm">
      {/* Filters */}
      {filters.map((f) =>
        f.type === "select" ? (
          <div key={f.field} className="flex flex-col">
            <label className="text-xs font-medium text-gray-600">{f.label}</label>
            <select
              value={values[f.field] || ""}
              onChange={(e) => handleFilterChange(f.field, e.target.value)}
              className="border rounded px-2 py-1 text-sm"
            >
              <option value="">All</option>
              {f.options?.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        ) : (
          <div key={f.field} className="flex flex-col">
            <label className="text-xs font-medium text-gray-600">{f.label}</label>
            <input
              type="text"
              value={values[f.field] || ""}
              onChange={(e) => handleFilterChange(f.field, e.target.value)}
              placeholder={`Search ${f.label}`}
              className="border rounded px-2 py-1 text-sm"
            />
          </div>
        )
      )}

      {/* Sorting */}
      {sortOptions.length > 0 && (
        <div className="flex flex-col">
          <label className="text-xs font-medium text-gray-600">Sort By</label>
          <select
            value={sort.field}
            onChange={(e) => handleSortChange(e.target.value)}
            className="border rounded px-2 py-1 text-sm"
          >
            <option value="">None</option>
            {sortOptions.map((s) => (
              <option key={s.field} value={s.field}>
                {s.label} ({sort.field === s.field ? sort.order : "asc/desc"})
              </option>
            ))}
          </select>
        </div>
      )}
    </div>
  );
};

export default FilterBar;
