export type WidgetType =
    | "banner"
    | "news"
    | "rules"
    | "parking"
    | "storage"
    | "weather"
    | "cameras";

export type DisplayWidget = {
    uid: number;
    id: number;
    type: WidgetType;
    title: string;
    width: number;
    height: number;
    x: number;
    y: number;
};

export type RawWidget = {
    _custom?: {
        value?: Partial<DisplayWidget>;
    };
} & Partial<DisplayWidget>;

export type DisplayTemplate = {
    widgets: RawWidget[];
    updatedAt: string;
};
