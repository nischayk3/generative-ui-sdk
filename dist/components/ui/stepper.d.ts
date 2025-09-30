import * as React from "react";
declare const Stepper: React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLDivElement> & React.RefAttributes<HTMLDivElement>>;
declare const StepperItem: React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLDivElement> & {
    isActive?: boolean;
    isCompleted?: boolean;
    isLast?: boolean;
} & React.RefAttributes<HTMLDivElement>>;
declare const StepperIndicator: React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLDivElement> & {
    isActive?: boolean;
    isCompleted?: boolean;
    step?: number;
} & React.RefAttributes<HTMLDivElement>>;
declare const StepperSeparator: React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLDivElement> & {
    isCompleted?: boolean;
} & React.RefAttributes<HTMLDivElement>>;
declare const StepperContent: React.ForwardRefExoticComponent<React.HTMLAttributes<HTMLDivElement> & React.RefAttributes<HTMLDivElement>>;
export { Stepper, StepperItem, StepperIndicator, StepperSeparator, StepperContent, };
