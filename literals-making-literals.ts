type codes = 400 | 401 | 404;
type status = "fail" | "error" | "info";
type errors = `${status}: ${codes}`;




// Hover on "errors" to see what values it supports.