import { describe, it, expect, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router-dom";
import { ProductTable } from "@/components/products/ProductTable";
import { SearchBar } from "@/components/products/SearchBar";
import { Pagination } from "@/components/ui/Pagination";
import { ErrorCard } from "@/components/ui/ErrorCard";
import { EmptyState } from "@/components/ui/EmptyState";
import { mockProducts } from "./mocks";

function renderWithRouter(ui: React.ReactElement) {
  return render(<MemoryRouter>{ui}</MemoryRouter>);
}

describe("ProductTable", () => {
  it("renders product rows", () => {
    renderWithRouter(<ProductTable products={mockProducts} isLoading={false} />);
    expect(screen.getByText("Essence Mascara Lash Princess")).toBeInTheDocument();
    expect(screen.getByText("Eyeshadow Palette with Mirror")).toBeInTheDocument();
    expect(screen.getByText("Powder Canister")).toBeInTheDocument();
  });

  it("shows loading skeletons when loading", () => {
    renderWithRouter(<ProductTable products={[]} isLoading={true} />);
    expect(screen.getByRole("status")).toBeInTheDocument();
  });

  it("shows empty state when no products match", () => {
    const onReset = vi.fn();
    renderWithRouter(<ProductTable products={[]} isLoading={false} onReset={onReset} />);
    expect(screen.getByText("No products found")).toBeInTheDocument();
    expect(screen.getByText("Clear all filters")).toBeInTheDocument();
  });

  it("renders the correct prices", () => {
    renderWithRouter(<ProductTable products={mockProducts} isLoading={false} />);
    expect(screen.getByText((_content, element) =>
      element?.textContent === "₦9.99"
    )).toBeInTheDocument();
    expect(screen.getByText((_content, element) =>
      element?.textContent === "₦19.99"
    )).toBeInTheDocument();
  });

  it("has accessible table headers", () => {
    renderWithRouter(<ProductTable products={mockProducts} isLoading={false} />);
    const table = screen.getByRole("table", { name: "Products list" });
    expect(table).toBeInTheDocument();
    expect(within(table).getByText("Product")).toBeInTheDocument();
    expect(within(table).getByText("Price")).toBeInTheDocument();
  });

  it("product rows are keyboard-focusable", () => {
    renderWithRouter(<ProductTable products={mockProducts} isLoading={false} />);
    const rows = screen.getAllByRole("link");
    expect(rows.length).toBe(3);
    rows.forEach((row) => {
      expect(row).toHaveAttribute("tabIndex", "0");
    });
  });
});

describe("SearchBar", () => {
  it("renders with initial value", () => {
    render(<SearchBar value="mascara" onChange={() => {}} />);
    expect(screen.getByDisplayValue("mascara")).toBeInTheDocument();
  });

  it("has accessible label", () => {
    render(<SearchBar value="" onChange={() => {}} />);
    expect(screen.getByLabelText("Search products")).toBeInTheDocument();
  });
});

describe("Pagination", () => {
  it("renders page buttons", () => {
    const onPageChange = vi.fn();
    render(<Pagination currentPage={1} totalPages={5} onPageChange={onPageChange} />);
    expect(screen.getByLabelText("Page 1")).toBeInTheDocument();
    expect(screen.getByLabelText("Page 5")).toBeInTheDocument();
  });

  it("highlights the current page", () => {
    render(<Pagination currentPage={3} totalPages={5} onPageChange={() => {}} />);
    const page3 = screen.getByLabelText("Page 3");
    expect(page3).toHaveAttribute("aria-current", "page");
  });

  it("disables previous on first page", () => {
    render(<Pagination currentPage={1} totalPages={5} onPageChange={() => {}} />);
    expect(screen.getByLabelText("Previous page")).toBeDisabled();
  });

  it("disables next on last page", () => {
    render(<Pagination currentPage={5} totalPages={5} onPageChange={() => {}} />);
    expect(screen.getByLabelText("Next page")).toBeDisabled();
  });

  it("calls onPageChange when clicking a page", async () => {
    const user = userEvent.setup();
    const onPageChange = vi.fn();
    render(<Pagination currentPage={1} totalPages={5} onPageChange={onPageChange} />);
    await user.click(screen.getByLabelText("Page 3"));
    expect(onPageChange).toHaveBeenCalledWith(3);
  });

  it("returns null when only one page", () => {
    const { container } = render(<Pagination currentPage={1} totalPages={1} onPageChange={() => {}} />);
    expect(container.innerHTML).toBe("");
  });
});

describe("ErrorCard", () => {
  it("shows error message and retry button", async () => {
    const user = userEvent.setup();
    const onRetry = vi.fn();
    render(<ErrorCard message="Network error" onRetry={onRetry} />);
    expect(screen.getByText("Network error")).toBeInTheDocument();
    await user.click(screen.getByText("Try again"));
    expect(onRetry).toHaveBeenCalledOnce();
  });

  it("has alert role", () => {
    render(<ErrorCard message="Error" />);
    expect(screen.getByRole("alert")).toBeInTheDocument();
  });
});

describe("EmptyState", () => {
  it("renders title and description", () => {
    render(<EmptyState title="No items" description="Try again later" />);
    expect(screen.getByText("No items")).toBeInTheDocument();
    expect(screen.getByText("Try again later")).toBeInTheDocument();
  });

  it("renders action button when provided", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<EmptyState title="Empty" action={{ label: "Refresh", onClick }} />);
    await user.click(screen.getByText("Refresh"));
    expect(onClick).toHaveBeenCalledOnce();
  });
});
