import { util } from "@europeum-ebsi/key-did-resolver";

const did =
  "did:key:z2dmzD81cgPx8Vki7JbuuMmFYrWPgYoytykUZ3eyqht1j9KbsEYvdrjxMjQ4tpnje9BDBTzuNDP3knn6qLZErzd4bJ5go2CChoPjd5GAH3zpFJP5fuwSk66U5Pq6EhF4nKnHzDnznEP8fX99nZGgwbAh1o7Gj1X52Tdhf7U4KTk66xsA5r";

try {
  util.validateDid(did);

  console.log("DID:", did);
  console.log("VALID: ✅");
} catch (error) {
  console.log("DID:", did);
  console.log("VALID: ❌");
  console.log("Error:", error.message);
}