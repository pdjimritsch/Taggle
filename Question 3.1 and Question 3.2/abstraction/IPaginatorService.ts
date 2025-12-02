/* Imported types */
import { Nullable, Optional } from '../types/declarations';

export interface IPaginatorService {

    /**
     * @description => Removes the HTML DIV reference children
     */
    clear() : void;

    /**
     * @description => Converts standard text content into an object.
     * @param content => Standard text content.
     * @param can_throw => Exception thrown indicator.
     */
    deserialize(content: any | undefined | null, can_throw: boolean): any[] | null;

    /**
     * @description => Generates a EVENT for the content display from a client based array within the HTML TABLE tbody section.
     * @param keyword
     * @param arr
     * @param tbody
     * @returns => Browser based event
     */
    display(keyword?: Optional<string>,  arr?: Optional<any[]>, tbody?: Optional<HTMLElement> ): Nullable<Event | any>;

    /**
     * @description => Controls the employment of the pagination control
     * @returns => Ability to use the pagination control.
     */
    enabled() : boolean;

    /**
     * @description => Gets the display event name
     * @returns => Display event name
     */
    event_name(): Nullable<string>;

    /**
     * @description => Displays filtered HTML grid / table list that contains the provided keywords from the INPUT element (target).
     * @param storage_name
     * @param target
     * @param tbody
     * @param event
     * @returns => HTML table that contains the provided keywords.
     */
    filter(storage_name: Optional<string>, target: Optional<HTMLElement>, tbody: Optional<HTMLElement>) : Nullable<Event | any>;

    /**
     * @description => Retrieves the referenced HTML TABLE element.
     * @returns => HTML TABLE element
     */
    getContents() : Nullable<any[] | any>;

    /**
     * @description => Retrieves the referenced HTML TABLE TBODY element.
     * @returns => HTML TABLE TBODY element.
     */
    getListBody(): Nullable<HTMLElement>;

    /**
     * @description => Retrieves the current page number that is displayed.
     * @returns => Page number from the pagination control
     */
    getPageNumber() : number;

    /**
     * @description => Gets the nomimated page size from the pagination control.
     * @returns => Page size from the pagination control
     */
    getPageSize() : number;

    /**
     * @description => Controls the displayed details of the pagination control.
     * @returns => paginator content verbosity
     */
    getVerbosity() : boolean;

    /**
     * @description => Controls the display of the paginator paging captions
     * @returns => True if the pagination control provides a caption, otherwise False.
     */
    hasCaption() : boolean;

    /**
     * @description =>
     * Principal / primary pagination control function.
     * Initializes the internal members.
     * Referenced just after creating an instance with the constructor.
     * @param div
     * @param content
     * @param dimension
     */
    initialize(div?: Optional<HTMLDivElement | any>, content?: Optional<any>, dimension?: Optional<string>) : void;

    /**
     * @description =>
     * Core Facility to grid / table based list pagination.
     * @param page_number
     * @param page_size
     * @returns
     */
    paginate(page_number: number, page_size: number) : void;

    /**
     * @description =>
     * Responds to the paginator paging facility to display the
     * respective <table> based list.
     * @param e
     * @param anchor
     * @param movement
     * @returns
     */
    respond(e: Optional<Event | any>, anchor: Optional<HTMLAnchorElement | any>, movement?: Optional<any>) : boolean;

    /**
     * @description => Assigns the paginator caption visibility.
     * @param visible
     */
    setCaptionVisibility(visible: Optional<any>): void;

    /**
     * @description => Initializes the container (array) member
     * @param content => Any text-based or object-based content.
     */
    setContent(content?: Optional<any>): void;

    /**
     * @description => Enables or disables the paginator utilisation.
     * @param enabled
     */
    setEnabled(enabled: Optional<any>): void;

    /**
     * @description =>
     * Assigns the reference to the HTML TABLE element.
     * @param list
     */
    setList(list: Optional<HTMLTableElement | any>): void;

    /**
     * @description =>
     * Assigns the reference to the HTML TABLE TBODY element.
     * @param tbody
     */
    setListBody(tbody: Optional<HTMLElement | any>): void;

    /**
     * @description =>
     * Assigns the reference to the HTML TABLE THEAD element.
     * @param thead
     */
    setListHead(thead: Optional<HTMLElement | any>): void;

    /**
     * @description =>
     * Assigns the referenced <SELECT> element
     * to the corresponding internal member.
     * @param selector
     */
    setPageSizeDropdown(selector: Optional<HTMLSelectElement | any>): void;

    /**
     * @description => Controls the pagination control visibliity.
     * @returns => True if the paginiation control is visible,
     * otherwise False.
     */
    visible() : boolean;
}
