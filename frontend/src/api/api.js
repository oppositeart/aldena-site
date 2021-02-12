import * as axios from "axios";

export const contactAPI = {
    sendData(name, phone, square = "-", message = "asas") {
        axios.post("/contact", {
            name: name,
            phone: phone,
            square: square,
            message: message
        });
    }
}
