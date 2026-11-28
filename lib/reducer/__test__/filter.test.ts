import { describe, expect, it } from "vitest";
import reducer, { resetFilter, setFilter, TFilterState } from '../filter'

const initialState: TFilterState = {
  search: '',
  category: '',
  sort: '',
  page: 1,
}

describe('filter Reducer', () => {
  it('change search', () => {
    expect(reducer(initialState, setFilter({ search: 'phone' })).search).toBe('phone')
  })

  it('change category', () => {
    expect(reducer(initialState, setFilter({ category: 'smartphones' })).category).toBe('smartphones')
  })

  it('change sort', () => {
    expect(reducer(initialState, setFilter({ sort: 'title_desc' })).sort).toBe('title_desc')
  })

  it('change search', () => {
    expect(reducer(initialState, setFilter({ search: 'phone' })).search).toBe('phone')
  })

  it('change search', () => {
    expect(reducer(initialState, setFilter({ page: 2 })).page).toBe(2)
  })

  it('reset filter', () => {
    let state = reducer(undefined, { type: "@@INIT" })
    state = reducer(state, setFilter({ page: 2 }))
    expect(state.page).toBe(2)
    state = reducer(state, resetFilter())
    expect(state).toEqual(initialState)
  })
})
