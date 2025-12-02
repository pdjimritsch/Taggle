import { HttpContextToken } from '@angular/common/http';
export const CACHING_ENABLED = new HttpContextToken<boolean>(() => true);
