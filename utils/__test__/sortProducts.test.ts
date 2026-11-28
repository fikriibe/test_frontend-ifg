import { TProduct } from "@/types/api";
import { describe, expect, it } from "vitest";
import sortProducts from "../sortProducts";

describe('sortProducts', () => {
  const items = [
    {
      title: 'Samsung',
      category: 'phone',
      stock: 10,
      price: 120
    },
    {
      title: 'Iphone',
      category: 'phone',
      stock: 5,
      price: 160
    },
    {
      title: 'Vivo',
      category: 'phone',
      stock: 100,
      price: 80
    },
    {
      title: 'Beng-Beng',
      category: 'snack',
      stock: 1000,
      price: 2
    },
    {
      title: 'Epson ES123',
      category: 'printer',
      stock: 50,
      price: 10
    },
  ] as TProduct[]
  it('without sort', () => {
    expect(sortProducts(items)).toEqual(items)
  })

  it("order text(title) asc", () => {
    expect(sortProducts(items, 'title_asc')[0].title).toBe('Beng-Beng')
  })

  it("order text(category) desc", () => {
    expect(sortProducts(items, 'category_desc')[0].category).toBe('snack')
  })

  it("order number(stock) asc", () => {
    expect(sortProducts(items, 'stock_asc')[0].stock).toBe(5)
  })

  it("order number(price) desc", () => {
    expect(sortProducts(items, 'price_desc')[0].price).toBe(160)
  })
})
