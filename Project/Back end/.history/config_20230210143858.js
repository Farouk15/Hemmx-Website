const env = process.env;
const config = {
            db:{
                host: env.DB_HOST || 'localhost',
                user: env.DB_USER || 'root',
                password: env.DB_PASSWORD || '',
                database: env.DB_NAME || 'hemmxdb',
                port: env.DB_PORT || 3306
            },
            salt:Math.floor(Math.random() * 3+10),
            privateKey:'mywebsiteprivatekeyff><؛×÷gngicmoviuroj%^&ffitjndmv#$%tokfnvbiuoO{Ufmvi)*thejfmguotif',
            // senderEmail: 'adelsabour.courses@gmail.com',
            // emailPass: 'hieaxpwziqkmqwvz',
            // smtpServer: 'smtp.gmail.com',
            // smtpPort: 587
}
module.exports = config;