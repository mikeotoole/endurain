import { mount } from '@vue/test-utils'
import { describe, expect, it } from 'vitest'

import i18n from '@/i18n'
import StravaConnectDialog from '@/features/integrations/components/StravaConnectDialog.vue'

const passthrough = { template: '<div><slot /></div>' }

describe('StravaConnectDialog', () => {
  it('keeps the numeric client ID as text while editing', async () => {
    const wrapper = mount(StravaConnectDialog, {
      props: { open: true, pending: false },
      global: {
        plugins: [i18n],
        stubs: {
          FormDialog: passthrough,
          PasswordInput: passthrough,
        },
      },
    })
    const clientIdInput = wrapper.get('#strava-client-id')

    await clientIdInput.setValue('123456')

    expect(clientIdInput.attributes('type')).toBe('text')
    expect(clientIdInput.attributes('inputmode')).toBe('numeric')
    expect((clientIdInput.element as HTMLInputElement).value).toBe('123456')
  })
})
