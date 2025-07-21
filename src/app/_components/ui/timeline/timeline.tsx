import { TimelineProps } from "@/app/_components/ui/timeline/types/timeline-data.type"



export function Timeline({ events }: TimelineProps) {
    return (
        <ul className="relative space-y-8 before:absolute before:top-0 before:left-1/2 before:h-full before:w-0.5 before:-translate-x-1/2 before:rounded-full before:bg-gray-200 dark:before:bg-gray-700">
            {events.map((event, index) => (
                <li
                    key={index}
                    className="group relative grid grid-cols-2 odd:-me-3 even:-ms-3"
                >
                    <div className="relative flex items-start gap-4 group-odd:flex-row-reverse group-odd:text-right group-even:order-last">
                        <span className="relative flex size-3">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                            <span className="relative inline-flex size-3 rounded-full bg-primary" />
                        </span>
                        <div className={`-mt-2 ${index % 2 === 0 ? "text-end" : ""}`}>
                            <time className="block text-xs/none font-medium text-primary">
                                {event.date}
                            </time>
                            <h3 className="text-lg font-bold text-primary">{event.title}</h3>
                            <p className="mt-0.5 text-sm text-white dark:text-gray-200">
                                {event.description}
                            </p>
                        </div>
                    </div>
                    <div aria-hidden="true"></div>
                </li>
            ))}
        </ul>
    )
}
