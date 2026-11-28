import { TProduct } from "@/types/api"

export default function sortProducts(items: TProduct[], sort?: string): TProduct[] {
  if (!sort) return items
  const sortKeys = sort?.split("_")
  return [...items].sort((a, b) => {
    const by = sortKeys[0] as keyof TProduct
    const order = sortKeys[1]
    if (['title', 'category'].includes(by)) {
      if (order == 'desc') return (b[by] as string).localeCompare(a[by] as string)
      return (a[by] as string).localeCompare(b[by] as string)
    }
    if(order === 'desc') return +b[by] - +a[by]
    return +a[by] - +b[by]
  })
}
