/**
 * https://css-tricks.com/almanac/properties/g/grid-template-columns/
 */

/** Imported Angular modules */

import {
  ChangeDetectionStrategy,
  Component,
  //DOCUMENT,
  effect,
  EffectRef,
  ElementRef,
  inject,
  Input,
  LOCALE_ID,
  OnDestroy,
  //PLATFORM_ID,
  resource,
  ResourceOptions,
  signal,
  ViewChild,
  WritableSignal,
} from '@angular/core';

import {
  ActivatedRoute,
  NavigationExtras,
  Router,
  RouterModule,
 } from '@angular/router';

/** Imported Angular Material modules */
import { version } from '@angular/material/package.json';
import { MatCardModule } from '@angular/material/card';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatIconModule } from '@angular/material/icon';

import {
  MatPaginator,
  MatPaginatorModule,
  PageEvent
} from '@angular/material/paginator';

/** Imported declarations */


/** Imported route names */
import { AppRouteNames } from '../../app.route.names';

/** Imported declarations */
import { IHydroMeter } from '../../abstraction/IHydroMeter';

import { IPaginate } from '../../abstraction/ipaginate';

import { NotificationComponent }
from '../notification/notification.component';

/** Imported services */

import { IHydroMeterService } from '../../abstraction/IHydroMeterService';
import { HydroMeterService, HydoMeterServiceRenderer } from '../../services/HydroMeterService';
import { LogService } from '../../services/log.service';

/** Imported tokens */
import { AnyInjectableToken } from '../../tokens/inject.tokens';

/** Imported types */
import { Optional } from '../../types/declarations';
import { IQueryFilter } from '../../abstraction/iqueryfilter';

/** Imported Functions */

import {
  IsEmptyInterface,
  IsSequenceEqual,
  ServerDate,
} from '../../common/core.functions';

/** Functions */

/**
   * @description => Acquires the inventory product items.
   * @param service  => Inventory product item service provider.
   * @param timestamp  => Current timestamp
   * @param qry => Customer product based enquiry, if provided.
   * @param scroll  => Angular Material content paginator defintion.
   */
async function getProducts(
  service: IHydroMeterService,
  scroll?: WritableSignal<IPaginate> | undefined | null): Promise<IHydroMeter[]> {
  return await (async () => {
    let signalled: IPaginate | null = null;
    if ((scroll === undefined) || (scroll === null)) {
      return await service.getReadingsAsync();
    } else {
      signalled = scroll();
    }
    if (signalled !== null) {
      return await service.getReadingsAsync();
    }
    return await service.getReadingsAsync();
  })();
}

@Component({
  standalone: true,
  selector: 'app-card-list',
  imports: [
    MatCardModule,
    MatGridListModule,
    MatIconModule,
    MatPaginatorModule,
    NotificationComponent,
    RouterModule
],
  providers: [
    HydroMeterService
  ],
  templateUrl: './card.list.component.html',
  styleUrl: './card.list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class CardListComponent implements OnDestroy {

  /**
   * @see: refer to FormatCurrency function in this file.
  */
  public readonly Locale = inject(LOCALE_ID);

  public readonly Logger = inject(LogService);

  /**
   * @description => Angular Material version
   */
  public readonly Version = version;

  /**
   *
   */
  @ViewChild(MatPaginator)
  protected _paginator!: ElementRef<MatPaginator>;

  /**
   *
   */
  @ViewChild('notification', { static: true})
  protected _notification!: NotificationComponent;

  // private readonly _document = inject(DOCUMENT);
  // private readonly _platform = inject(PLATFORM_ID);

  private readonly _service_scope =
      AnyInjectableToken<IHydroMeterService>(
        HydoMeterServiceRenderer(true, true, true),
        'CardListComponent_CollectibleService_Inject',
        'root');
  private readonly _service =
        inject<IHydroMeterService>(this._service_scope, { optional: false });

  private _scroll =
    signal({ limit: 10, page_number: 1 } as IPaginate);

  private _current_date = new Date();

  /**
   *
   */
  private _query_date_signal = signal<[Date, IQueryFilter]>([this._current_date, { } as IQueryFilter]);

  /**
   *
   */
  private _resource_options : ResourceOptions<Optional<IHydroMeter[]>, [Date, IQueryFilter]> = {
    params: () => this._query_date_signal(),
    loader: async (args: any) => {
      return await getProducts(this._service, args.params[0]);
    }
  };

  /**
   * Resource reference for the acquired inventory list
   */
  private _resource = resource(this._resource_options);

  private _effective!: EffectRef;

  /**
   *
   */
  private _container!: IHydroMeter[];

  /**
   * Initializes the activity to fetch the inventory products.
   */
  constructor(
    private readonly _router: Router,
    private readonly _currRoute: ActivatedRoute) {
    this._container = [];
    this._effective = effect(() => {
      const enquiry = this.getRouteQuery(this._currRoute);
      if ((enquiry !== null) && (IsEmptyInterface(enquiry) === false)) {
        console.log(`card.list.component. Enquiry: ${enquiry.query}. Timestamp: ${ServerDate()}`);
        this._current_date = new Date();
        this._query_date_signal.set([this._current_date, enquiry]);
      }
      /**
       * Display the customer enquiry response
       * or
       * the initial splash page response
       */
      const status = this._resource.status();
      if ((status === 'resolved') && this._resource.hasValue()) {
        const sequence = this._resource.value();
        if (sequence !== undefined && sequence !== null) {
          if (Array.isArray(sequence) && sequence.length > 0) {
            if (this._container.length > 0) {
              this._container = [];
            }
            this._container.push(... sequence);
          }
        }
      } else if (status === 'error') {
        this.displayError(this._resource.error());
      }
    }, { manualCleanup: true });
  }

  /**Properties */

  /**
   * Gets the acquired advertised inventory items.
   */
  @Input()
  public get DataSource() : IHydroMeter[] {
    return this._container;
  }
  public set DataSource(iterable: IHydroMeter[]) {
    if (iterable !== undefined && iterable !== null &&
      Array.isArray(iterable)) {
      if (iterable.length > 0 && this._container.length > 0 &&
        !IsSequenceEqual<IHydroMeter, IHydroMeter>(this._container, iterable)) {
        const useq = new Set(this._container);
        const vseq = new Set(iterable);
        const difference = useq.difference(vseq);
        difference.forEach(val => {
          if (this._container.includes(val) === false) {
            this._container.push(val);
          }
        });
      } else if (this._container.length === 0) {
        this._container.push(... iterable);
      }
    }
  }

  /**
   * Events
   */

  /**
   * Remove component based resources
   */
  ngOnDestroy(): void {
    if (this._effective !== null) {
      this._effective.destroy();
    }
  }

  /**
   * @description => Displays the card image presentation
   * @param card => Card content visual presentation
   */
  public onDisplay(
    card: IHydroMeter | undefined | null,
    evt: Event | undefined | null) : void  {
    const destination = AppRouteNames.CardRouteName;
    if (card !== undefined && card !== null) {
      if ((this._router.navigate !== undefined) &&
        (typeof this._router.navigate === 'function')) {
        const options: NavigationExtras = {
          replaceUrl: true,
          skipLocationChange: true,
          queryParams: { 'params': JSON.stringify(card) },
        };
        this._router.navigate([destination], options)
      } else if ((this._router.navigateByUrl !== undefined) &&
          (typeof this._router.navigateByUrl === 'function')) {
        const options: NavigationExtras = {
          replaceUrl: true,
          skipLocationChange: true,
          queryParams: { 'params': JSON.stringify(card) },
        }
        this._router.navigateByUrl(destination, options);
      }
    }
    if (evt !== undefined && evt !== null && evt instanceof Event) {
      evt.stopPropagation();
      evt.preventDefault();
    }
  }

  /**
   *
   */
  public onPress(
    card?: IHydroMeter | null | undefined,
    evt?: KeyboardEvent | null | undefined) {
    const destination = AppRouteNames.CardRouteName;
    if (card !== undefined && card !== null) {
      if (typeof this._router.navigate === 'function') {
        const options: NavigationExtras = {
          replaceUrl: true,
          skipLocationChange: true,
          queryParams: { 'params': JSON.stringify(card) },
        };
        this._router.navigate([destination], options);
      } else if (typeof this._router.navigateByUrl === 'function') {
        const options: NavigationExtras = {
          replaceUrl: true,
          skipLocationChange: true,
          queryParams: { 'params': JSON.stringify(card) },
        }
        this._router.navigateByUrl(destination, options);
      }
    }
    if (evt !== undefined && evt !== null && evt instanceof Event) {
      evt.stopPropagation();
      evt.preventDefault();
    }
  }

  /**
   * Updates the the inventory list appearance
   */
  public onPageLimitChange(evt: PageEvent): void {
    if (this._scroll !== null) {
      const scroll = this._scroll();
      scroll.page_number = evt.pageIndex;
      scroll.limit = evt.pageSize;
      this._scroll.set(scroll);
      this._current_date = new Date();
      const value = this._query_date_signal();
      this._query_date_signal.set([this._current_date, value[1]]);
      this._resource = resource(this._resource_options);
    }
  }

  /** Functions */

  /**
   * @description
   *    => Removes the occurrence of 'obverse' or 'reverse' from the
   *       card caption.
   */
  public FormatCaption(caption: string | IHydroMeter | null): string {
    if (caption !== null && typeof caption === 'string') {
      return caption
        .replaceAll('obverse', '')
        .replaceAll('reverse', '')
        .trim()
    } else if (caption !== null && typeof caption === 'object') {
      try {
        if (((caption as IHydroMeter) !== undefined) &&
            ((caption as IHydroMeter) !== null)) {
          const content = (caption as IHydroMeter).MeterSerial;
          if (content !== undefined && content !== null) {
            return content
              .replaceAll('obverse', '')
              .replaceAll('reverse', '')
              .trim();
          }
        }
      } catch (err) {
        this.Logger.LogError(err);
      }
    }

    return '';
  }

  /**
   * @description
   *  => Displays the encountered error within the browser console.
   */
  private displayError(err?: Error | undefined | null) : void {
    if (err !== undefined && err !== null) {
      if (err instanceof TypeError) {
        console.error(err);
      } else if (err instanceof Error) {
        console.error(err);
      } else if (typeof err === 'string') {
        console.error(new Error((err as string).trim()));
      }
    }
  }

  /**
   *
   */
  private getRouteQuery(route: ActivatedRoute | undefined | null): IQueryFilter | null {
    let qry : IQueryFilter | null = null;
    try {
      if (route != undefined && route !== null) {
        let params = route.snapshot.paramMap.get('params') as string;
        if (params === undefined || params === null) {
          params = route.snapshot.params['params'] as string;
        }
        if (params === undefined || params === null) {
          params = route.snapshot.queryParams['params'] as string;
        }
        if (params as string !== undefined && params as string !== null) {
          if ((params as string).trim().length > 0) {
            console.log(`card.list.component. Line 540. params: ${params}. Timestamp: ${ServerDate()}`);
            qry = { query: params };
          }
        }
      }
    } catch (err : Error | any) {
      qry = null;
      this.displayError(err);
    }
    return qry;
  }

}
