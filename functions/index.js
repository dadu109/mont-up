const { runWith } = require('firebase-functions/v1');
const { defineSecret } = require('firebase-functions/params');
const cors = require('cors')({ origin: true });
const nodemailer = require('nodemailer');

const gmailUsername = defineSecret('GMAIL_USERNAME');
const gmailPassword = defineSecret('GMAIL_PASSWORD');

module.exports.sendMail = runWith({ secrets: [gmailUsername, gmailPassword] }).https.onRequest((req, res) => {
    cors(req, res, () => {
        console.log(req.body);

        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: gmailUsername.value(),
                pass: gmailPassword.value()
            }
        });

        const mailOptions = {
            from: req.body.email,
            to: 'miczekdev@gmail.com',
            subject: 'Nowa próba kontaktu z twojej strony!',
            html: `
                <div style="text-align:center;font-size:20px;font-family: 'Montserrat', sans-serif;">
                <p >Próba kontaktu: <span style='font-weight:bold'>${req.body.iin}</span></p>
                <p >E-mail: <span style='font-weight:bold'>${req.body.email}</span></p>
                <p>Numer telefonu: <span style='font-weight:bold'>${req.body.nr}</span></p>
                <br />
                <p>Treść: <span style='font-weight:bold'> ${req.body.text}</span></p>
                <div>
            `
        };

        return transporter.sendMail(mailOptions, (erro) => {
            if (erro) {
                return res.send(erro.toString());
            }
            return res.send({ mailSent: true });
        });
    });
});
