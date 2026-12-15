import { CAMPAIGNS } from './campaigns.mjs'

const DEFAULT_PASSWORD = 'Test123'
const WRONG_PASSWORD = 'WrongPassword1'

export const customerOne = {
  username: '1@test.com',
  password: DEFAULT_PASSWORD,
  campaigns: [
    CAMPAIGNS.ONE,
    CAMPAIGNS.TWO,
    CAMPAIGNS.FIVE,
  ],
}

export const customerTwo = {
  username: '2@test.com',
  password: DEFAULT_PASSWORD,
  campaigns: [CAMPAIGNS.THREE, CAMPAIGNS.FOUR],
}

export const unknownUser = {
  username: 'nobody@test.com',
  password: DEFAULT_PASSWORD,
}

export const wrongPasswordUser = {
  ...customerOne,
  password: WRONG_PASSWORD,
}
