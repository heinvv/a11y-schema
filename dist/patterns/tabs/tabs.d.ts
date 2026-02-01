/**
 * Tabs Pattern Implementation
 * Based on WAI-ARIA Authoring Practices Guide
 * https://www.w3.org/WAI/ARIA/apg/patterns/tabs/
 */
export interface TabsConfig {
    strict?: boolean;
    activation?: 'auto' | 'manual';
    orientation?: 'horizontal' | 'vertical';
    loop?: 'true' | 'false';
    onChange?: (tabIndex: number, tabElement: HTMLElement) => void;
    idPrefix?: string;
    announceChanges?: boolean;
}
export declare class Tabs {
    private container;
    private tablist;
    private tabs;
    private panels;
    private currentIndex;
    private config;
    constructor(container: HTMLElement, userConfig?: TabsConfig);
    private init;
    private findElements;
    private validateElements;
    private setupARIA;
    private setTablistAttributes;
    private applyOrientationStyling;
    private setupForgivingMode;
    private setupStrictMode;
    private ensureElementIds;
    private setStaticAriaAttributes;
    private setIntelligentTabindex;
    private setInitialDynamicAttributes;
    private validateRequiredAttributes;
    private setupEvents;
    private handleTabClick;
    private selectInitialTab;
    private handleKeydown;
    private isOrientationMatch;
    selectTab(index: number, shouldAnnounce?: boolean): void;
    private isValidTabIndex;
    private updateTabStates;
    private announceTabChange;
    private notifyTabChange;
    getSelectedIndex(): number;
    destroy(): void;
    static init(element: HTMLElement, config?: TabsConfig): Tabs;
}
//# sourceMappingURL=tabs.d.ts.map