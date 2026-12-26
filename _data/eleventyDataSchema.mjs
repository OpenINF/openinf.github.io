import { z } from 'zod';
import { fromZodError } from 'zod-validation-error';

/**
 * Checks one page's data, and is handed every page's in turn by Eleventy.
 * @param {object} data The data cascade for a single template.
 */
const validate = (data) => {
  const result = z
    .object({
      // `.optional()` rather than `.or(z.undefined())`: a union with
      // `undefined` does not make the key itself optional, so pages without
      // `draft` front matter would be rejected as "expected nonoptional".
      draft: z.boolean().optional(),
    })
    .safeParse(data);

  if (result.error) {
    throw fromZodError(result.error);
  }
};

// A file in `_data/` is named after the key it provides, and Eleventy calls
// whatever it exports to find the value. So this exports a function that
// returns the validator; given the validator itself, Eleventy would run it
// once, against the global data, and store the undefined that comes back.
export default () => validate;
