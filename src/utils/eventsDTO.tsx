export const EventsDTO = {
    send: (data: any) => {
        return {
            event_title: data?.event_title,
            event_summary: data?.event_summary,
            overview: data?.overview,
            what_to_expect: data?.what_to_expect,
            whats_included: data?.whats_included,
            what_to_bring: data?.what_to_bring,
            image: data?.image,
            event_type: data?.event_type,
            start_date:data?.start_date,
            pastEvent_description:"",
            end_date:data?.end_date || null,
            start_time:data?.start_time,
            end_time:data?.end_time,
            map_url: data?.map_url,
            venue_name: data?.venue_name,
            meta_title: data?.meta_title,
            meta_description: data?.meta_description,
            meta_keywords: data?.meta_keywords,
            highlights: data?.highlights,
            event_category: data?.event_category,
            categoryId:data?.event_category,
            tickets: [
                ...data.tickets.map((item: any) => (

                    {
                        ticket_heading:item?.ticket_heading,
                        type: "paid",
                        total_quantity: Number(item?.total_quantity),
                        price: parseFloat(item?.price),
                        price_for_child: parseFloat(item?.price_for_child),
                        sales_start: item?.sales_start,
                        sales_end: item?.sales_end,
                        start_time: item?.start_time,
                        end_time: item?.end_time,
                    }
                ))
            ],
        };
    },
    pastEvent: (data: any,pastEvent_description:any) => {
        return {
            event_title: data?.event_title,
            event_summary: data?.event_summary,
            overview: data?.overview,
            what_to_expect: data?.what_to_expect,
            whats_included: data?.whats_included,
            what_to_bring: data?.what_to_bring,
            image: data?.image,
            event_type: data?.event_type,
            start_date:data?.start_date,
            pastEvent_description:pastEvent_description,
            end_date:data?.end_date || null,
            start_time:data?.start_time,
            end_time:data?.end_time,
            map_url: data?.map_url,
            venue_name: data?.venue_name,
            meta_title: data?.meta_title,
            meta_description: data?.meta_description,
            meta_keywords: data?.meta_keywords,
            highlights: data?.highlights,
            event_category: data?.event_category,
            categoryId:data?.event_category,
            tickets: [
                ...data.tickets.map((item: any) => (

                    {
                        ticket_heading:item?.ticket_heading,
                        type: "paid",
                        total_quantity: Number(item?.total_quantity),
                        price: parseFloat(item?.price),
                        price_for_child: parseFloat(item?.price_for_child),
                        sales_start: item?.sales_start,
                        sales_end: item?.sales_end,
                        start_time: item?.start_time,
                        end_time: item?.end_time,
                    }
                ))
            ],
        };
    },
    receive: (data: any) => {},
};