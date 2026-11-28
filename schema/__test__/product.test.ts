import { describe, expect, it } from "vitest";
import { updateSchema } from "../product";

describe("updateSchema", () => {
  it("test valid data", async () => {
    await expect(
      updateSchema.isValid({
        id: 1,
        title: 'Samsung',
        category: 'phone',
        price: 100,
        stock: 1
      })
    ).resolves.toBe(true)
  })

  it("not valid data", async () => {
    await expect(
      updateSchema.isValid({
        title: 'Sa',
        price: 0,
      })
    ).resolves.toBe(false)
  })
})
