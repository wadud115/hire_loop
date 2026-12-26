
"use client";

import { Select, Label, ListBox } from "@heroui/react";

const categories = [
  "Engineering",
  "Design",
  "Marketing",
  "Business",
  "Finance",
  "Other",
];

const jobTypes = [
  "Full-time",
  "Part-time",
  "Internship",
  "Contract",
];

const locations = [
  "Remote",
  "Dhaka",
  "Sylhet",
  "Chittagong",
  "Other",
];

const salaries = [
  { label: "20k – 40k", min: 20000, max: 40000 },
  { label: "40k – 60k", min: 40000, max: 60000 },
  { label: "60k – 100k", min: 60000, max: 100000 },
  { label: "100k – 150k", min: 100000, max: 150000 },
  { label: "150k+", min: 150000, max: null },
];

const sortOptions = [
  { label: "Latest Jobs", value: "latest" },
  { label: "Oldest Jobs", value: "oldest" },
  { label: "Salary: Low to High", value: "low" },
  { label: "Salary: High to Low", value: "high" },
];

const FilterSelect = ({
  label,
  value,
  options,
  onChange,
  placeholder,
}) => (
  <Select
    selectedKey={value || null}
    onSelectionChange={onChange}
    className="w-full"
  >
    <Label>{label}</Label>
    <Select.Trigger>
      <Select.Value placeholder={placeholder} />
      <Select.ClearButton />
      <Select.Indicator />
    </Select.Trigger>

    <Select.Popover>
      <ListBox>
        {options.map((option) => {
          const item =
            typeof option === "string"
              ? { label: option, value: option }
              : option;

          return (
            <ListBox.Item
              key={item.value || item.label}
              id={item.value || item.label}
              textValue={item.label}
            >
              <Label>{item.label}</Label>
              <ListBox.ItemIndicator />
            </ListBox.Item>
          );
        })}
      </ListBox>
    </Select.Popover>
  </Select>
);

export default function JobSearchFilter({
  filters,
  onFilterChange,
  onClear,
}) {
  const update = (key, value) => {
    onFilterChange({ ...filters, [key]: value || "" });
  };

  const salaryOptions = [
    { label: "Any Salary", value: "all" },
    ...salaries.map((salary) => ({
      label: salary.label,
      value: salary.label,
    })),
  ];

  return (
    <div className="w-full rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-[#171717]">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold">Find Your Dream Job</h2>
          <p className="text-sm text-gray-500">
            Search and filter jobs that match your skills.
          </p>
        </div>

        <button
          onClick={onClear}
          className="text-sm font-semibold text-blue-600 hover:underline"
        >
          Clear Filters
        </button>
      </div>

      <div className="mb-5">
        <input
          type="search"
          value={filters.search}
          onChange={(e) => update("search", e.target.value)}
          placeholder="Search by job title or keyword..."
          className="w-full rounded-xl border border-gray-300 bg-transparent px-4 py-3 outline-none focus:border-blue-500 dark:border-gray-700"
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <FilterSelect
          label="Category"
          placeholder="All Categories"
          value={filters.category}
          options={categories}
          onChange={(value) => update("category", value)}
        />

        <FilterSelect
          label="Job Type"
          placeholder="All Types"
          value={filters.type}
          options={jobTypes}
          onChange={(value) => update("type", value)}
        />

        <FilterSelect
          label="Location"
          placeholder="All Locations"
          value={filters.city}
          options={locations}
          onChange={(value) => update("city", value)}
        />

        <FilterSelect
          label="Salary Range"
          placeholder="Any Salary"
          value={filters.salary}
          options={salaryOptions}
          onChange={(value) => update("salary", value)}
        />

        <FilterSelect
          label="Sort By"
          placeholder="Latest Jobs"
          value={filters.sort}
          options={sortOptions}
          onChange={(value) => update("sort", value)}
        />
      </div>
    </div>
  );
}
