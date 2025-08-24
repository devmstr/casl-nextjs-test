import bcrypt from 'bcryptjs'

interface ICypher {
  hash(password: string): Promise<string>
  compare(password: string, hash: string): Promise<boolean>
}

class CypherImpl implements ICypher {
  async hash(password: string) {
    const salt = await bcrypt.genSalt(10)
    return bcrypt.hash(password, salt)
  }

  async compare(password: string, hash: string) {
    return bcrypt.compare(password, hash)
  }
}

// Singleton instance
export const Cypher = new CypherImpl()
