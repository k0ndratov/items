import { describe, it, expect, beforeEach } from 'vitest'
import { mount, VueWrapper } from '@vue/test-utils'
import App from '../App.vue'

let wrapper: VueWrapper

const createComponent = () => {
  wrapper = mount(App)
}

describe('App', () => {
  beforeEach(() => {
    createComponent()
  })

  it('renders title', () => {
    expect(wrapper.text()).toContain('NestJS + Vue')
  })

  it('renders Health Check section', () => {
    expect(wrapper.text()).toContain('Health Check')
  })

  it('renders Items Request section', () => {
    expect(wrapper.text()).toContain('Items Request')
  })
})
