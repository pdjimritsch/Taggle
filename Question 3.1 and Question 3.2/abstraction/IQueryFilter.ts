/** Imported enumerations */
import { Commodity } from '../enumerations/commodity';

export interface IQueryFilter {
  composition?: string | null | undefined;
  country?: string | null | undefined;
  grading?: string | number | null | undefined;
  lustre?: string | null | undefined;
  province?: string | null | undefined;
  query?: string | null | undefined;
  selection?: Commodity | undefined;
  year?: number | null | undefined;
}
