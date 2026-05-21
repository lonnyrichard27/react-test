import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from "react";

interface SearchableDropdownProps {
  id: string;
  label: string;
  options: string[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  allOptionLabel?: string;
  required?: boolean;
  error?: string;
  disabled?: boolean;
  labelClassName?: string;
}

export function SearchableDropdown({
  id,
  label,
  options,
  value,
  onChange,
  placeholder = "Select an option",
  allOptionLabel,
  required = false,
  error,
  disabled = false,
  labelClassName = "mb-1 block text-sm font-medium text-gray-700",
}: SearchableDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [highlightIndex, setHighlightIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const listboxId = useId();

  const filteredOptions = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return options;
    return options.filter((option) => option.toLowerCase().includes(query));
  }, [options, search]);

  const selectableOptions = useMemo(
    () => (allOptionLabel ? ["" as const, ...filteredOptions] : filteredOptions),
    [allOptionLabel, filteredOptions],
  );

  const displayValue = value || allOptionLabel || placeholder;

  const close = useCallback(() => {
    setIsOpen(false);
    setSearch("");
    setHighlightIndex(0);
  }, []);

  const open = useCallback(() => {
    if (disabled) return;
    setIsOpen(true);
    setHighlightIndex(0);
  }, [disabled]);

  const select = useCallback(
    (option: string) => {
      onChange(option);
      close();
    },
    [onChange, close],
  );

  useEffect(() => {
    if (!isOpen) return;

    searchInputRef.current?.focus();

    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current?.contains(event.target as Node)) return;
      close();
    };

    const handleEscape = (event: globalThis.KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.stopPropagation();
      close();
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen, close]);

  useEffect(() => {
    setHighlightIndex(0);
  }, [search]);

  const handleTriggerKeyDown = (event: ReactKeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;

    if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      open();
    }
  };

  const handleListKeyDown = (event: ReactKeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setHighlightIndex((index) => Math.min(index + 1, selectableOptions.length - 1));
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setHighlightIndex((index) => Math.max(index - 1, 0));
      return;
    }

    if (event.key === "Enter") {
      event.preventDefault();
      const selected = selectableOptions[highlightIndex];
      if (selected !== undefined) select(selected);
      return;
    }

    if (event.key === "Escape") {
      event.preventDefault();
      event.stopPropagation();
      close();
    }
  };

  const triggerClass = `flex w-full items-center justify-between rounded-lg border bg-white px-3 py-2 text-left text-sm disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-gray-400 ${
    error ? "border-red-400 bg-red-50" : "border-gray-300 text-gray-900"
  }`;

  const errorId = `err-${id}`;

  return (
    <div ref={containerRef} className="relative">
      <label htmlFor={id} className={labelClassName}>
        {label}
        {required && " *"}
      </label>

      <button
        id={id}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-controls={listboxId}
        aria-invalid={!!error}
        aria-describedby={error ? errorId : undefined}
        onClick={() => (isOpen ? close() : open())}
        onKeyDown={handleTriggerKeyDown}
        className={triggerClass}
      >
        <span className={value ? "text-gray-900" : "text-gray-500"}>{displayValue}</span>
        <svg
          className={`h-4 w-4 shrink-0 text-gray-400 transition-transform ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
          aria-hidden="true"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute z-50 mt-1 w-full overflow-hidden rounded-lg border border-gray-200 bg-white shadow-lg">
          <div className="border-b border-gray-100 p-2">
            <input
              ref={searchInputRef}
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              onKeyDown={handleListKeyDown}
              placeholder="Search..."
              aria-label={`Search ${label.toLowerCase()}`}
              className="w-full rounded-md border border-gray-200 px-3 py-1.5 text-sm"
            />
          </div>

          <ul
            id={listboxId}
            role="listbox"
            aria-label={label}
            className="max-h-48 overflow-y-auto py-1"
          >
            {allOptionLabel && (
              <li
                role="option"
                aria-selected={value === ""}
                onMouseEnter={() => setHighlightIndex(0)}
                onClick={() => select("")}
                className={`cursor-pointer px-3 py-2 text-sm ${
                  highlightIndex === 0 ? "bg-orange-50 text-orange-700" : "text-gray-700 hover:bg-gray-50"
                } ${value === "" ? "font-medium" : ""}`}
              >
                {allOptionLabel}
              </li>
            )}

            {filteredOptions.map((option, index) => {
              const itemIndex = allOptionLabel ? index + 1 : index;
              const isSelected = value === option;
              const isHighlighted = highlightIndex === itemIndex;

              return (
                <li
                  key={option}
                  role="option"
                  aria-selected={isSelected}
                  onMouseEnter={() => setHighlightIndex(itemIndex)}
                  onClick={() => select(option)}
                  className={`cursor-pointer px-3 py-2 text-sm ${
                    isHighlighted ? "bg-orange-50 text-orange-700" : "text-gray-700 hover:bg-gray-50"
                  } ${isSelected ? "font-medium" : ""}`}
                >
                  {option}
                </li>
              );
            })}

            {filteredOptions.length === 0 && (
              <li className="px-3 py-2 text-sm text-gray-500">No results found</li>
            )}
          </ul>
        </div>
      )}

      {error && (
        <p id={errorId} className="mt-1 text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
}
