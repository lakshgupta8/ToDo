import * as React from 'react';
import { DayPicker } from 'react-day-picker';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../lib/utils';

export type CalendarProps = React.ComponentProps<typeof DayPicker>;

function Calendar({
    className,
    classNames,
    showOutsideDays = true,
    ...props
}: CalendarProps) {
    return (
        <DayPicker
            showOutsideDays={showOutsideDays}
            className={cn('bg-bg-secondary shadow-xl p-3 border border-border-color rounded-xl', className)}
            classNames={{
                months: 'flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0',
                month: 'space-y-4 relative pb-10',
                caption: 'flex justify-center pt-1 items-center w-full',
                caption_label: 'text-sm font-medium text-text-primary',
                nav: 'absolute bottom-0 left-0 w-full flex justify-between px-2',
                nav_button: cn(
                    'bg-transparent opacity-50 hover:opacity-100 p-0 w-7 h-7 text-text-secondary hover:text-gold-500 transition-opacity'
                ),
                nav_button_previous: '',
                nav_button_next: '',
                table: 'w-full border-collapse space-y-1',
                head_row: 'flex',
                head_cell:
                    'text-text-secondary rounded-md w-9 font-normal text-[0.8rem]',
                row: 'flex w-full mt-2',
                cell: 'text-center text-sm relative px-1 [&:has([aria-selected])]:bg-gold-500/10 first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20',
                day: cn(
                    'hover:bg-white/5 aria-selected:opacity-100 p-0 rounded-md w-9 h-9 font-normal text-text-primary transition-colors'
                ),
                day_selected:
                    'bg-gold-500 text-black hover:bg-gold-500 hover:text-black focus:bg-gold-500 focus:text-black font-bold',
                day_today: 'bg-white/5 text-text-primary',
                day_outside: 'text-text-secondary opacity-50',
                day_disabled: 'text-text-secondary opacity-50',
                day_range_middle:
                    'aria-selected:bg-gold-500/20 aria-selected:text-gold-500',
                day_hidden: 'invisible',
                ...classNames,
            }}
            components={{
                Chevron: ({ orientation, ...props }) => {
                    if (orientation === 'left') {
                        return <ChevronLeft className="w-4 h-4" {...props} />;
                    }
                    return <ChevronRight className="w-4 h-4" {...props} />;
                },
            }}
            {...props}
        />
    );
}
Calendar.displayName = 'Calendar';

export { Calendar };
