import { customAlphabet } from 'nanoid'

interface IdGenerator {
  length?: number
  generate?: (length: number) => string
}

class IdGeneratorImpl implements IdGenerator {
  private readonly alphabet = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  private readonly defaultLength = 13
  generate = (length: number = this.defaultLength): string => {
    if (length <= 0) {
      customAlphabet(this.alphabet, this.defaultLength)()
    }
    return customAlphabet(this.alphabet, length)()
  }
}

export const generateId = new IdGeneratorImpl().generate
