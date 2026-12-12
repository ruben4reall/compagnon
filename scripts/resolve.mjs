// Lets plain Node run the mod's modules, whose imports carry no extension.
import { registerHooks } from 'node:module'

registerHooks({
  resolve: (specifier, context, next) =>
    next(/^\.\.?\/.*\/?[a-z]+$/.test(specifier) ? `${specifier}.ts` : specifier, context),
})
