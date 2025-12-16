import {create} from "zustand";
import {persist, createJSONStorage} from "zustand/middleware"
import type { notificationDAO, notificationItemDAO } from "~/http/account-api/types";
import { createUserSessionStorage } from "~/utils/helpers/userStorage";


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
            name:"notification-store",
            storage: createUserSessionStorage("notification-store"),
        }
    )
)