import { EbsiWallet } from "@cef-ebsi/wallet-lib";

const privateKey =
  "0a9a229c18f1777949243bbe875b754b77fb9cb3612c8b5c37876888f54f9731";

const wallet = new EbsiWallet(privateKey);

const publicKey = wallet.getPublicKey();
console.log("Public key:", publicKey);

const publicKeyPem = wallet.getPublicKey({ format: "pem" });
console.log("Public key PEM:", publicKeyPem);

const publicKeyJwk = wallet.getPublicKey({ format: "jwk" });
console.log("Public key JWK:", publicKeyJwk);

const ethereumAddress = wallet.getEthereumAddress();
console.log("Ethereum address:", ethereumAddress);