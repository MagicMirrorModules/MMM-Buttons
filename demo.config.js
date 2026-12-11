/**
 * Demo configuration for MMM-Buttons module development.
 *
 * Usage: node --run demo
 */

const config = {
    address: "localhost",
    port: 8080,
    ipWhitelist: ["127.0.0.1", "::1", "::ffff:127.0.0.1"],
    language: "en",
    logLevel: ["INFO", "LOG", "WARN", "ERROR"],
    timeFormat: 24,
    units: "metric",

    modules: [
        {
            module: "alert"
        },
        {
            module: "clock",
            position: "top_left"
        },
        {
            module: "MMM-Buttons",
            position: "bottom_left",
            header: "Button Debug",
            config: {
                debugLimit: 10,
                buttons: [
                    {
                        pin: 25,
                        name: "monitor",
                        shortPress: [
                            {
                                notification: "SHOW_ALERT",
                                payload: {
                                    type: "notification",
                                    title: "Monitor button",
                                    message: "Short press detected"
                                }
                            }
                        ],
                        longPress: [
                            {
                                notification: "SHOW_ALERT",
                                payload: {
                                    type: "notification",
                                    title: "Monitor button",
                                    message: "Long press detected"
                                }
                            }
                        ]
                    },
                    {
                        pin: 24,
                        name: "power",
                        longPress: [
                            {
                                notification: "SHOW_ALERT",
                                payload: {
                                    type: "notification",
                                    title: "Power button",
                                    message: "Keep pressed for 3 seconds"
                                }
                            }
                        ]
                    }
                ]
            }
        }
    ]
};

if (typeof module !== "undefined") {
    module.exports = config;
}
