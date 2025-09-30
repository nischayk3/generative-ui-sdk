import { z } from 'zod';
export declare const BaseComponentSchema: z.ZodObject<{
    type: z.ZodString;
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const CardSchema: z.ZodSchema;
export declare const AccordionSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"accordion">;
    sections: z.ZodArray<z.ZodObject<{
        id: z.ZodOptional<z.ZodString>;
        title: z.ZodString;
        content: z.ZodUnknown;
        disabled: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    accordionType: z.ZodOptional<z.ZodEnum<{
        single: "single";
        multiple: "multiple";
    }>>;
    collapsible: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export declare const TextSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"text">;
    content: z.ZodString;
    variant: z.ZodOptional<z.ZodEnum<{
        default: "default";
        small: "small";
        muted: "muted";
        lead: "lead";
    }>>;
}, z.core.$strip>;
export declare const TabsSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"tabs">;
    tabs: z.ZodPipe<z.ZodArray<z.ZodObject<{
        id: z.ZodOptional<z.ZodAny>;
        title: z.ZodDefault<z.ZodOptional<z.ZodString>>;
        content: z.ZodAny;
        disabled: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>, z.ZodTransform<{
        id: string;
        title: string;
        content: any;
        disabled?: boolean | undefined;
    }[], {
        title: string;
        content: any;
        id?: any;
        disabled?: boolean | undefined;
    }[]>>;
    defaultValue: z.ZodOptional<z.ZodString>;
    orientation: z.ZodOptional<z.ZodEnum<{
        vertical: "vertical";
        horizontal: "horizontal";
    }>>;
}, z.core.$strip>;
export declare const SeparatorSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"separator">;
    orientation: z.ZodOptional<z.ZodEnum<{
        vertical: "vertical";
        horizontal: "horizontal";
    }>>;
}, z.core.$strip>;
export declare const SectionSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"section">;
    title: z.ZodOptional<z.ZodString>;
    content: z.ZodOptional<z.ZodAny>;
    fields: z.ZodOptional<z.ZodArray<z.ZodAny>>;
    components: z.ZodOptional<z.ZodArray<z.ZodAny>>;
    layout: z.ZodOptional<z.ZodEnum<{
        default: "default";
        grid: "grid";
        compact: "compact";
    }>>;
}, z.core.$strip>;
export declare const ButtonSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"button">;
    children: z.ZodString;
    variant: z.ZodOptional<z.ZodEnum<{
        default: "default";
        link: "link";
        destructive: "destructive";
        outline: "outline";
        secondary: "secondary";
        ghost: "ghost";
    }>>;
    size: z.ZodOptional<z.ZodEnum<{
        default: "default";
        sm: "sm";
        lg: "lg";
        icon: "icon";
    }>>;
    disabled: z.ZodOptional<z.ZodBoolean>;
    onClick: z.ZodOptional<z.ZodFunction<z.core.$ZodFunctionArgs, z.core.$ZodFunctionOut>>;
}, z.core.$strip>;
export declare const InputSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"input">;
    inputType: z.ZodOptional<z.ZodEnum<{
        number: "number";
        text: "text";
        email: "email";
        password: "password";
        tel: "tel";
        url: "url";
    }>>;
    placeholder: z.ZodOptional<z.ZodString>;
    value: z.ZodOptional<z.ZodString>;
    disabled: z.ZodOptional<z.ZodBoolean>;
    required: z.ZodOptional<z.ZodBoolean>;
    min: z.ZodOptional<z.ZodNumber>;
    max: z.ZodOptional<z.ZodNumber>;
    step: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
export declare const TextareaSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"textarea">;
    placeholder: z.ZodOptional<z.ZodString>;
    value: z.ZodOptional<z.ZodString>;
    disabled: z.ZodOptional<z.ZodBoolean>;
    required: z.ZodOptional<z.ZodBoolean>;
    rows: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
export declare const SelectSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"select">;
    options: z.ZodArray<z.ZodObject<{
        value: z.ZodString;
        label: z.ZodString;
        disabled: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    placeholder: z.ZodOptional<z.ZodString>;
    value: z.ZodOptional<z.ZodString>;
    disabled: z.ZodOptional<z.ZodBoolean>;
    required: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export declare const CheckboxSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"checkbox">;
    label: z.ZodOptional<z.ZodString>;
    checked: z.ZodOptional<z.ZodBoolean>;
    disabled: z.ZodOptional<z.ZodBoolean>;
    required: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export declare const RadioGroupSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"radioGroup">;
    options: z.ZodArray<z.ZodObject<{
        value: z.ZodString;
        label: z.ZodString;
        disabled: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
    value: z.ZodOptional<z.ZodString>;
    disabled: z.ZodOptional<z.ZodBoolean>;
    required: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export declare const SwitchSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"switch">;
    label: z.ZodOptional<z.ZodString>;
    checked: z.ZodOptional<z.ZodBoolean>;
    disabled: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export declare const SliderSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"slider">;
    min: z.ZodOptional<z.ZodNumber>;
    max: z.ZodOptional<z.ZodNumber>;
    step: z.ZodOptional<z.ZodNumber>;
    value: z.ZodOptional<z.ZodArray<z.ZodNumber>>;
    disabled: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export declare const ToggleSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"toggle">;
    children: z.ZodAny;
    pressed: z.ZodOptional<z.ZodBoolean>;
    disabled: z.ZodOptional<z.ZodBoolean>;
    size: z.ZodOptional<z.ZodEnum<{
        default: "default";
        sm: "sm";
        lg: "lg";
    }>>;
}, z.core.$strip>;
export declare const ToggleGroupSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"toggleGroup">;
    toggleType: z.ZodOptional<z.ZodEnum<{
        single: "single";
        multiple: "multiple";
    }>>;
    value: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodArray<z.ZodString>]>>;
    disabled: z.ZodOptional<z.ZodBoolean>;
    items: z.ZodArray<z.ZodObject<{
        value: z.ZodString;
        children: z.ZodUnknown;
        disabled: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const AvatarSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"avatar">;
    src: z.ZodOptional<z.ZodString>;
    alt: z.ZodOptional<z.ZodString>;
    fallback: z.ZodOptional<z.ZodString>;
    size: z.ZodOptional<z.ZodEnum<{
        default: "default";
        sm: "sm";
        lg: "lg";
        xl: "xl";
    }>>;
    name: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const BadgeSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"badge">;
    children: z.ZodOptional<z.ZodString>;
    text: z.ZodOptional<z.ZodString>;
    variant: z.ZodOptional<z.ZodEnum<{
        default: "default";
        destructive: "destructive";
        outline: "outline";
        secondary: "secondary";
    }>>;
}, z.core.$strip>;
export declare const ProgressSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"progress">;
    value: z.ZodOptional<z.ZodNumber>;
    max: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
export declare const SkeletonSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"skeleton">;
    className: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const AlertSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"alert">;
    title: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    variant: z.ZodOptional<z.ZodEnum<{
        default: "default";
        destructive: "destructive";
    }>>;
}, z.core.$strip>;
export declare const AlertDialogSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"alertDialog">;
    title: z.ZodString;
    description: z.ZodString;
    cancelText: z.ZodOptional<z.ZodString>;
    confirmText: z.ZodOptional<z.ZodString>;
    actionText: z.ZodOptional<z.ZodString>;
    variant: z.ZodOptional<z.ZodEnum<{
        default: "default";
        destructive: "destructive";
    }>>;
    trigger: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
        text: z.ZodString;
        variant: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>]>>;
    onConfirm: z.ZodOptional<z.ZodFunction<z.core.$ZodFunctionArgs, z.core.$ZodFunctionOut>>;
    onCancel: z.ZodOptional<z.ZodFunction<z.core.$ZodFunctionArgs, z.core.$ZodFunctionOut>>;
    onAction: z.ZodOptional<z.ZodFunction<z.core.$ZodFunctionArgs, z.core.$ZodFunctionOut>>;
}, z.core.$strip>;
export declare const DialogSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"dialog">;
    title: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    content: z.ZodOptional<z.ZodAny>;
    trigger: z.ZodOptional<z.ZodAny>;
    open: z.ZodOptional<z.ZodBoolean>;
    onOpenChange: z.ZodOptional<z.ZodFunction<z.core.$ZodFunctionArgs, z.core.$ZodFunctionOut>>;
}, z.core.$strip>;
export declare const DrawerSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"drawer">;
    title: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    content: z.ZodOptional<z.ZodAny>;
    side: z.ZodOptional<z.ZodEnum<{
        top: "top";
        right: "right";
        bottom: "bottom";
        left: "left";
    }>>;
    open: z.ZodOptional<z.ZodBoolean>;
    onOpenChange: z.ZodOptional<z.ZodFunction<z.core.$ZodFunctionArgs, z.core.$ZodFunctionOut>>;
}, z.core.$strip>;
export declare const SonnerSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"sonner">;
    message: z.ZodString;
    sonnerType: z.ZodOptional<z.ZodEnum<{
        success: "success";
        error: "error";
        warning: "warning";
        info: "info";
    }>>;
    duration: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
export declare const BreadcrumbSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"breadcrumb">;
    items: z.ZodArray<z.ZodObject<{
        label: z.ZodString;
        href: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const MenubarSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"menubar">;
    items: z.ZodArray<z.ZodObject<{
        label: z.ZodString;
        children: z.ZodOptional<z.ZodAny>;
        disabled: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const NavigationMenuSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"navigationMenu">;
    items: z.ZodArray<z.ZodObject<{
        title: z.ZodString;
        href: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
        items: z.ZodOptional<z.ZodArray<z.ZodObject<{
            title: z.ZodString;
            href: z.ZodString;
            description: z.ZodOptional<z.ZodString>;
        }, z.core.$strip>>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const PaginationSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"pagination">;
    currentPage: z.ZodNumber;
    totalPages: z.ZodNumber;
    onPageChange: z.ZodOptional<z.ZodFunction<z.core.$ZodFunctionArgs, z.core.$ZodFunctionOut>>;
    showFirstLast: z.ZodOptional<z.ZodBoolean>;
    showPrevNext: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export declare const TableSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"table">;
    columns: z.ZodArray<z.ZodObject<{
        header: z.ZodString;
        field: z.ZodString;
        sortable: z.ZodOptional<z.ZodBoolean>;
        width: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>;
    rows: z.ZodArray<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    sortable: z.ZodOptional<z.ZodBoolean>;
    selectable: z.ZodOptional<z.ZodBoolean>;
    pagination: z.ZodOptional<z.ZodBoolean>;
    pageSize: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
export declare const ChartSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"chart">;
    title: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    chartType: z.ZodOptional<z.ZodEnum<{
        bar: "bar";
        line: "line";
        pie: "pie";
        area: "area";
        doughnut: "doughnut";
        radar: "radar";
        scatter: "scatter";
    }>>;
    data: z.ZodObject<{
        labels: z.ZodArray<z.ZodString>;
        datasets: z.ZodArray<z.ZodObject<{
            label: z.ZodOptional<z.ZodString>;
            data: z.ZodArray<z.ZodNumber>;
            backgroundColor: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodArray<z.ZodString>]>>;
            borderColor: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodArray<z.ZodString>]>>;
            borderWidth: z.ZodOptional<z.ZodNumber>;
        }, z.core.$strip>>;
    }, z.core.$strip>;
    options: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    sparkline: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export declare const FormSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"form">;
    title: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    fields: z.ZodDefault<z.ZodArray<z.ZodObject<{
        name: z.ZodString;
        label: z.ZodString;
        type: z.ZodEnum<{
            number: "number";
            textarea: "textarea";
            select: "select";
            checkbox: "checkbox";
            switch: "switch";
            slider: "slider";
            text: "text";
            datePicker: "datePicker";
            email: "email";
            password: "password";
            tel: "tel";
            url: "url";
            radio: "radio";
        }>;
        required: z.ZodOptional<z.ZodBoolean>;
        placeholder: z.ZodOptional<z.ZodString>;
        options: z.ZodOptional<z.ZodArray<z.ZodString>>;
        value: z.ZodOptional<z.ZodAny>;
        min: z.ZodOptional<z.ZodNumber>;
        max: z.ZodOptional<z.ZodNumber>;
        step: z.ZodOptional<z.ZodNumber>;
    }, z.core.$strip>>>;
    submitText: z.ZodOptional<z.ZodString>;
    onSubmit: z.ZodOptional<z.ZodFunction<z.core.$ZodFunctionArgs, z.core.$ZodFunctionOut>>;
    layout: z.ZodOptional<z.ZodEnum<{
        grid: "grid";
        vertical: "vertical";
        horizontal: "horizontal";
    }>>;
}, z.core.$strip>;
export declare const CollapsibleSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"collapsible">;
    title: z.ZodString;
    content: z.ZodAny;
    defaultOpen: z.ZodOptional<z.ZodBoolean>;
    disabled: z.ZodOptional<z.ZodBoolean>;
}, z.core.$strip>;
export declare const HoverCardSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"hoverCard">;
    trigger: z.ZodAny;
    content: z.ZodAny;
    open: z.ZodOptional<z.ZodBoolean>;
    onOpenChange: z.ZodOptional<z.ZodFunction<z.core.$ZodFunctionArgs, z.core.$ZodFunctionOut>>;
    side: z.ZodOptional<z.ZodEnum<{
        top: "top";
        right: "right";
        bottom: "bottom";
        left: "left";
    }>>;
    align: z.ZodOptional<z.ZodEnum<{
        start: "start";
        center: "center";
        end: "end";
    }>>;
}, z.core.$strip>;
export declare const DropdownMenuSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"dropdownMenu">;
    trigger: z.ZodAny;
    items: z.ZodArray<z.ZodObject<{
        label: z.ZodString;
        onClick: z.ZodOptional<z.ZodFunction<z.core.$ZodFunctionArgs, z.core.$ZodFunctionOut>>;
        disabled: z.ZodOptional<z.ZodBoolean>;
        separator: z.ZodOptional<z.ZodBoolean>;
        items: z.ZodOptional<z.ZodArray<z.ZodObject<{
            label: z.ZodString;
            onClick: z.ZodOptional<z.ZodFunction<z.core.$ZodFunctionArgs, z.core.$ZodFunctionOut>>;
            disabled: z.ZodOptional<z.ZodBoolean>;
        }, z.core.$strip>>>;
    }, z.core.$strip>>;
    side: z.ZodOptional<z.ZodEnum<{
        top: "top";
        right: "right";
        bottom: "bottom";
        left: "left";
    }>>;
    align: z.ZodOptional<z.ZodEnum<{
        start: "start";
        center: "center";
        end: "end";
    }>>;
}, z.core.$strip>;
export declare const PopoverSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"popover">;
    trigger: z.ZodAny;
    content: z.ZodAny;
    open: z.ZodOptional<z.ZodBoolean>;
    onOpenChange: z.ZodOptional<z.ZodFunction<z.core.$ZodFunctionArgs, z.core.$ZodFunctionOut>>;
}, z.core.$strip>;
export declare const TooltipSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"tooltip">;
    content: z.ZodString;
    children: z.ZodAny;
    side: z.ZodOptional<z.ZodEnum<{
        top: "top";
        right: "right";
        bottom: "bottom";
        left: "left";
    }>>;
    align: z.ZodOptional<z.ZodEnum<{
        start: "start";
        center: "center";
        end: "end";
    }>>;
}, z.core.$strip>;
export declare const ContextMenuSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"contextMenu">;
    trigger: z.ZodAny;
    items: z.ZodArray<z.ZodObject<{
        label: z.ZodString;
        onClick: z.ZodOptional<z.ZodFunction<z.core.$ZodFunctionArgs, z.core.$ZodFunctionOut>>;
        disabled: z.ZodOptional<z.ZodBoolean>;
        separator: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const ScrollAreaSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"scrollArea">;
    children: z.ZodAny;
    height: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>>;
    width: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodNumber]>>;
}, z.core.$strip>;
export declare const SheetSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"sheet">;
    title: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    content: z.ZodAny;
    side: z.ZodOptional<z.ZodEnum<{
        top: "top";
        right: "right";
        bottom: "bottom";
        left: "left";
    }>>;
    open: z.ZodOptional<z.ZodBoolean>;
    onOpenChange: z.ZodOptional<z.ZodFunction<z.core.$ZodFunctionArgs, z.core.$ZodFunctionOut>>;
}, z.core.$strip>;
export declare const AspectRatioSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"aspectRatio">;
    ratio: z.ZodOptional<z.ZodNumber>;
    children: z.ZodAny;
}, z.core.$strip>;
export declare const ResizableSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"resizable">;
    direction: z.ZodOptional<z.ZodEnum<{
        vertical: "vertical";
        horizontal: "horizontal";
    }>>;
    children: z.ZodAny;
    defaultSize: z.ZodOptional<z.ZodNumber>;
    minSize: z.ZodOptional<z.ZodNumber>;
    maxSize: z.ZodOptional<z.ZodNumber>;
}, z.core.$strip>;
export declare const CalendarSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"calendar">;
    mode: z.ZodOptional<z.ZodEnum<{
        single: "single";
        range: "range";
    }>>;
    selected: z.ZodOptional<z.ZodAny>;
    onSelect: z.ZodOptional<z.ZodFunction<z.core.$ZodFunctionArgs, z.core.$ZodFunctionOut>>;
    title: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    events: z.ZodOptional<z.ZodArray<z.ZodObject<{
        title: z.ZodString;
        date: z.ZodString;
        time: z.ZodOptional<z.ZodString>;
        location: z.ZodOptional<z.ZodString>;
        description: z.ZodOptional<z.ZodString>;
    }, z.core.$strip>>>;
    onEventClick: z.ZodOptional<z.ZodString>;
}, z.core.$strip>;
export declare const DatePickerSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"datePicker">;
    date: z.ZodOptional<z.ZodAny>;
    setDate: z.ZodOptional<z.ZodFunction<z.core.$ZodFunctionArgs, z.core.$ZodFunctionOut>>;
}, z.core.$strip>;
export declare const CommandSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"command">;
    placeholder: z.ZodOptional<z.ZodString>;
    items: z.ZodArray<z.ZodObject<{
        value: z.ZodString;
        label: z.ZodString;
        onSelect: z.ZodOptional<z.ZodFunction<z.core.$ZodFunctionArgs, z.core.$ZodFunctionOut>>;
    }, z.core.$strip>>;
    emptyText: z.ZodOptional<z.ZodString>;
    onValueChange: z.ZodOptional<z.ZodFunction<z.core.$ZodFunctionArgs, z.core.$ZodFunctionOut>>;
}, z.core.$strip>;
export declare const StepperSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"stepper">;
    steps: z.ZodArray<z.ZodObject<{
        title: z.ZodString;
        description: z.ZodOptional<z.ZodString>;
        content: z.ZodOptional<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
            type: z.ZodString;
        }, z.core.$loose>]>>;
    }, z.core.$strip>>;
    currentStep: z.ZodDefault<z.ZodNumber>;
    showContent: z.ZodDefault<z.ZodBoolean>;
    allowSkip: z.ZodDefault<z.ZodBoolean>;
    showNavigation: z.ZodDefault<z.ZodBoolean>;
}, z.core.$strip>;
export declare const DataTableSchema: z.ZodObject<{
    id: z.ZodOptional<z.ZodString>;
    className: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"dataTable">;
    title: z.ZodOptional<z.ZodString>;
    description: z.ZodOptional<z.ZodString>;
    data: z.ZodArray<z.ZodRecord<z.ZodString, z.ZodUnknown>>;
    columns: z.ZodArray<z.ZodUnion<readonly [z.ZodString, z.ZodObject<{
        key: z.ZodString;
        title: z.ZodString;
        sortable: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>, z.ZodObject<{
        header: z.ZodString;
        field: z.ZodString;
        sortable: z.ZodOptional<z.ZodBoolean>;
    }, z.core.$strip>]>>;
    searchable: z.ZodDefault<z.ZodBoolean>;
    sortable: z.ZodDefault<z.ZodBoolean>;
    filterable: z.ZodDefault<z.ZodBoolean>;
}, z.core.$strip>;
export declare const validateComponentByType: (data: any) => false | z.ZodSafeParseResult<unknown>;
export declare const ComponentSchema: z.ZodCustom<unknown, unknown>;
export type ComponentType = z.infer<typeof ComponentSchema>;
export type ButtonProps = z.infer<typeof ButtonSchema>;
export type CardProps = z.infer<typeof CardSchema>;
export type FormProps = z.infer<typeof FormSchema>;
export type TableProps = z.infer<typeof TableSchema>;
export type ChartProps = z.infer<typeof ChartSchema>;
export type TabsProps = z.infer<typeof TabsSchema>;
export type SectionProps = z.infer<typeof SectionSchema>;
export type AvatarProps = z.infer<typeof AvatarSchema>;
export type BadgeProps = z.infer<typeof BadgeSchema>;
export type AccordionProps = z.infer<typeof AccordionSchema>;
export type CalendarProps = z.infer<typeof CalendarSchema>;
export type DatePickerProps = z.infer<typeof DatePickerSchema>;
export type DropdownMenuProps = z.infer<typeof DropdownMenuSchema>;
export type PopoverProps = z.infer<typeof PopoverSchema>;
export type TooltipProps = z.infer<typeof TooltipSchema>;
export type ResizableProps = z.infer<typeof ResizableSchema>;
export type StepperProps = z.infer<typeof StepperSchema>;
export type DataTableProps = z.infer<typeof DataTableSchema>;
