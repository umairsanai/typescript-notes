function calculateBill(requests: number, tier?: "pro" | "enterprise") {
    if (!tier) {
        return 0;
    } 
    if (tier === "pro") {
        return requests * 1;
    } 
    return requests * 2;
}



console.log("The bill of the 100 requests in free tier: ", calculateBill(100));
console.log("The bill of the 100 requests in pro tier: ", calculateBill(100, "pro"));
console.log("The bill of the 100 requests in enterprise tier: ", calculateBill(100, "enterprise"));