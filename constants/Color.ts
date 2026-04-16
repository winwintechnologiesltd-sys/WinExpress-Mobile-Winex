export const Colors = {
    primary: {
        "50": "#33180B",
        "40": "#552912",
        "30": "#7F3D1B",
        "20": "#A95124",
        "10": "#D4662D",
        "0": "#F1921F",
        "+10": "#FE9058",
        "+20": "#FEA679",
        "+30": "#FEBC9A",
        "+40": "#FFD3BC",
        "+50": "#FFE4D7"
    },
    secondary: {
        orange: "#FF8C32",
        blue: "#3651ab",
        dark: "#06113c",
        background: "#FFF9F6"
    },
    text: {
        title: "#291B13",
        body: "#58514D",
        helper: "#706F77",
        white: "#FFFFFF"
    },
    error: {
        text: "#840B0B",
        border: "#BF5E5E",
        background: "#F5E7E7"
    },
    success: {
        text: "#084F21",
        border: "#327A4B",
        background: "#DEEAE2"
    },
    info: {
        text: "#0E3185",
        border: "#6386DA",
        background: "#E7EDF9"
    },
    warning: {
        text: "#D29C17",
        border: "#FCC641",
        background: "#154AC7"
    },
    gray: {
        "1": "#404341",
        "2": "#6B706C",
        "3": "#D5D7D5",
        "4": "#E6E7E6"
    }
};

export type Color = typeof Colors.primary;