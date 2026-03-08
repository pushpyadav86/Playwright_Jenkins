import cryptoJs from "crypto-js";

export default class commonUtils{     
    
    private secretKey : string;

    // Initialize the secret key from environment variables in the constructor.
    constructor(){
        //this.secretKey = process.env.SECRET_KEY ? process.env.SECRET_KEY : "";
        if (process.env.SECRET_KEY) {
            this.secretKey = process.env.SECRET_KEY;
        } else {
            throw new Error("SECRET_KEY is not defined in environment variables.");
        }
    }

    // Encrypts the given data using AES encryption and returns the encrypted string.
    public encryptData(data : string){
        const encryptedData = cryptoJs.AES.encrypt(data, this.secretKey).toString();
        console.log("Encrypted Data:", encryptedData);  
        return encryptedData;
    }   

    // Decrypts the given encrypted data using AES decryption and returns the original string.
    public decryptData(encdata : string){
        const decryptedData = cryptoJs.AES.decrypt(encdata, this.secretKey).toString(cryptoJs.enc.Utf8);
        console.log("Decrypted Data:", decryptedData);  
        return decryptedData;
    }
}
