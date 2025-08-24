import { chain } from '@/middlewares/chain'
import { withAuthMiddleware } from './middlewares/with-auth.middleware'

export default chain([withAuthMiddleware /* withI18nMiddleware */])

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|images|favicon.ico).*)']
}
