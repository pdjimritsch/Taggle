import { IHydroMeter } from './IHydroMeter';

export interface IHydroMeterService {
    addReadingAsync(data?: IHydroMeter | null | undefined): Promise<boolean>;
    getReadingsAsync(serial?: string | null | undefined): Promise<IHydroMeter[]>;
    updateReadingAsync(data?: IHydroMeter | null | undefined): Promise<boolean>;
}