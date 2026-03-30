import Ajv, { ErrorObject } from "ajv";
import addFormats from 'ajv-formats';
const ajv = new Ajv({
  allErrors: true,
  strict: false
});
addFormats(ajv)

export function validateSchema<T>(schema: object, data: T): void {
  const validate = ajv.compile(schema);
  const valid = validate(data);

  if (!valid) {
    throw new Error(
      "Schema validation failed:\n" +
      JSON.stringify(validate.errors as ErrorObject[], null, 2)
    );
  }
}