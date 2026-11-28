import { describe, expect, it } from "vitest";
import reducer, { resetStep, setCurrentStep, submitStep1, submitStep2, submitStep3, TFormCreateState } from '../formCreate'

const initialState: TFormCreateState = {
  currentStep: 1,
  isTouch: false,
  step1: {},
  step2: {},
  step3: {},
}

describe('FormCreateState', () => {
  it("initial", () => {
    expect(reducer(undefined, { type: "@@INIT" })).toEqual(initialState)
  })

  it("Submit Step 1", () => {
    const step1Filling = {
      title: 'Samsung S22',
      brand: 'Samsung',
      category: 'smartphones',
      description: 'this is the flagship series of Samsung'
    }
    const state = reducer(initialState, submitStep1(step1Filling))
    expect(state.step1).toEqual(step1Filling)
    expect(state.isTouch).toBe(true)
    expect(state.currentStep).toBe(2)
  })

  it("Submit Step 2", () => {
    const step2Filling = {
      price: 100,
      stock: 0,
      discountPercentage: 0,
      variants: [
        {
          color: 'red',
          size: 'lg',
          sku: 'SKU-RED-1001',
          extraPrice: 100
        }
      ]
    }
    const state = reducer(initialState, submitStep2(step2Filling))
    expect(state.step2).toEqual(step2Filling)
    expect(state.currentStep).toBe(3)
  })

  it("Submit Step 3", () => {
    const step3Filling = {
      weight: 100,
      dimensions: {
        width: 2,
        height: 2,
        depth: 2
      },
      fragile: true,
      shippingInformation: "Mudah Rusak"
    }
    const state = reducer(initialState, submitStep3(step3Filling))
    expect(state.step3).toEqual(step3Filling)
    expect(state.currentStep).toBe(4)
  })

  it("set Current Step", () => {
    expect(reducer(initialState, setCurrentStep(2)).currentStep).toBe(2)
  })

  it("reset Step", () => {
    const step1Filling = {
      title: 'Samsung S22',
      brand: 'Samsung',
      category: 'smartphones',
      description: 'this is the flagship series of Samsung'
    }
    let state = reducer(initialState, submitStep1(step1Filling))
    expect(state.isTouch).toBe(true)
    expect(state.currentStep).toBe(2)
    state = reducer(state, resetStep())
    expect(state.isTouch).toBe(false)
  })
})
