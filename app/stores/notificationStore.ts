import {create} from "zustand";
import {persist} from "zustand/middleware"
import type { notificationDAO, notificationItemDAO } from "~/http/account-api/types";


interface notificationState{
    notification: notificationItemDAO[] | null;
    setNotification: (notification: notificationItemDAO[]) => void;
}
export const useNotificationStore = create<notificationState>()(
    persist(
        (set)=> ({
            notification: [],

            setNotification: (notifications) =>
                set({notification : notifications})
        }),
        {
            name:"notification-storage",
        }
    )
)