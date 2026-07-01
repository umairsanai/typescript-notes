type RESPONSE_STATUS_CODE = 200 | 400 | 500;

function makeResponseMessage(status: RESPONSE_STATUS_CODE): string {
    if (status === 200) {
        return "The response is perfectly fine!";
    }
    if (status === 400) {
        return "Bad request";
    }
    if (status === 500) {
        return "Internal Server Error";
    }

    // hover over the 'status' variable

    // If we didn't cover all the possible values of the RESPONSE_STATUS_CODE, 
    // the "satisfies" keyword will give the error.

    throw new Error(`Unexpected status code: ${status satisfies never}`);
}