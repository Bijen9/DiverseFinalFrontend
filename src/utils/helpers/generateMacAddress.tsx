import { APIGenerateMacaddress } from "../../api/macaddress";
import showNotify from "../notify";
import { deleteCookie, getCookie, setCookie } from "cookies-next/client";

const generateTrackerValue = () => {
    let tracker = getCookie("tracker");
    if (!tracker) {
        deleteCookie("user");
        deleteCookie("token");
        const currentTimestamp = Date.now();
        const randomNumber = (Math.random() + 1).toString(36).substring(7);
        const trackerValue = currentTimestamp + randomNumber.toUpperCase();
        setCookie("tracker", trackerValue);
        return trackerValue;
    } else {
        return tracker;
    }
};

export const generateTracker = async () => {
    const trackerValue = generateTrackerValue();
    try {
        const res = await APIGenerateMacaddress({ macAddress: trackerValue });
        const user = {
            id: res?.data?.id,
            username: "CUSTOMER",
            role: "CUSTOMER",
            email: "CUSTOMER",
        };

        // Store user data in a cookie (as a stringified JSON)
        setCookie("user", JSON.stringify(user));
        setCookie("token", res?.data?.token);
    } catch (e: any) {
        showNotify("error", e);
    }
};
