import { notifications } from "@mantine/notifications";

const showNotify= (condition: "success" | "error" | "warning" | "loading", message: string) => {
    notifications.show({
        autoClose: 3000,
        message,
       position: "bottom-right",
        withBorder: true,
        __size:"xl",
        color:
            condition === "success"
                ? "green"
                : condition === "error"
                    ? "red"
                    : condition === "warning"
                        ? "yellow"
                        : "blue",
        classNames: {
            root: "custom-notification-root",
        },
        loading: condition === "loading",
    });
};

export default showNotify;
