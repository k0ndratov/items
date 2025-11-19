import { describe, it, expect, beforeEach } from 'vitest'
import { mount, VueWrapper } from '@vue/test-utils'
import ItemsRequest from '../components/ItemsRequest.vue'

let wrapper: VueWrapper

const createComponent = () => {
  wrapper = mount(ItemsRequest)
}

describe('ItemsRequest', () => {
  beforeEach(() => {
    createComponent()
  })

  it('renders form', () => {
    expect(wrapper.find('form').exists()).toBe(true)
  })

  it('renders limit input', () => {
    expect(wrapper.find('label[for="limit"]').exists()).toBe(true)
    expect(wrapper.find('input#limit').exists()).toBe(true)
  })

  it('renders offset input', () => {
    expect(wrapper.find('label[for="offset"]').exists()).toBe(true)
    expect(wrapper.find('input#offset').exists()).toBe(true)
  })

  it('renders request count input', () => {
    expect(wrapper.find('label[for="requestCount"]').exists()).toBe(true)
    expect(wrapper.find('input#requestCount').exists()).toBe(true)
  })

  it('renders delay input', () => {
    expect(wrapper.find('label[for="delay"]').exists()).toBe(true)
    expect(wrapper.find('input#delay').exists()).toBe(true)
  })

  it('renders submit button', () => {
    const button = wrapper.find('button[type="submit"]')
    expect(button.exists()).toBe(true)
    expect(button.text()).toContain('Fetch Items')
  })

  it('does not show statistics initially', () => {
    expect(wrapper.text()).not.toContain('Statistics')
  })
})
