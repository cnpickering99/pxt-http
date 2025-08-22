// http.ts
//% color=#0fbc11 icon="\uf0e8"
//% block="http"
namespace http {
    /**
     * Send a POST request
     * @param url the url to send to
     * @param body JSON string body
     * @param handler callback with response text
     */
    //% block="POST %url body %body"
    export function post(url: string, body: string, handler: (resp: string) => void) {
        // @ts-ignore
        fetch(url, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: body
        })
        .then((res: Response) => res.text())
        .then((text: string) => {
            handler(text)
        })
        .catch(err => {
            handler("Error: " + err)
        })
    }
}
