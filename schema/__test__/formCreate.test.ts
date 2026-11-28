import { describe, expect, it } from "vitest";
import { step1Schema, step2Schema, step3Schema } from "../formCreate";

describe("step1Schema", () => {
  it('test valid data', async () => {
    await expect(step1Schema.isValid({
      title: 'Samsung S22',
      brand: 'Samsung',
      category: 'phones',
      description: 'this is flagship smartphones from Samsung'
    })).resolves.toBe(true)
  })

  it('test invalid data', async () => {
    await expect(step1Schema.isValid({
      title: 'Sa',
      description: 'HP'
    })).resolves.toBe(false)
  })
})

describe('step2Schema', () => {
  it('test valid data', async () => {
    await expect(step2Schema.isValid({
      price: 100,
      stock: 1,
      discountPercentage: 20,
      variants: [
        {
          color: 'red',
          size: 'LG',
          sku: 'SKU-RED-1001',
          extraPrice: 10
        }
      ]
    })).resolves.toBe(true)
  })

  it('test invalid data', async () => {
    await expect(step2Schema.isValid({
      price: 0,
      discountPercentage: 100,
      variants: [
        {
          sku: 'sku-re-100',
          extraPrice: -1
        }
      ]
    })).resolves.toBe(false)
  })
})

describe('step3Schema', () => {
  it('test valid data', async() => {
    await expect(step3Schema.isValid({
      weight: 10,
      dimensions: {
        width: 10,
        height: 10,
        depth: 10,
      },
      fragile: false
    })).resolves.toBe(true)
  })

  it('test valid data with fragile', async() => {
    await expect(step3Schema.isValid({
      weight: 10,
      dimensions: {
        width: 10,
        height: 10,
        depth: 10,
      },
      fragile: true,
      shippingInformation: "Mudah Rusak"
    })).resolves.toBe(true)
  })

  it('test invalid data', async() => {
    await expect(step3Schema.isValid({
      weight: 0,
      dimensions: {
        width: 0,
        height: 0,
        depth: 0,
      },
      fragile: true,
      shippingInformation: ""
    })).resolves.toBe(false)
  })
})
