import nodemailer from "nodemailer";
import { LogRepository } from "../../domain/repository/log.repository";
import {
    LogEntity,
    LogSeverityLevel,
} from "../../domain/entities/log.entities";

interface SendEmailOptions {
    to: string | string[];
    subject: string;
    htmlBody: string;
    attachements?: Attachement[];
}

interface Attachement {
    filename: string;
    path: string;
}

export class EmailService {
    private transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: process.env.MAILER_EMAIL,
            pass: process.env.MAILER_SECRET_KEY,
        },
    });

    constructor(private readonly logRepository: LogRepository) {}

    async sendEmail(options: SendEmailOptions): Promise<boolean> {
        const { to, subject, htmlBody, attachements = [] } = options;

        try {
            const sentInformation = await this.transporter.sendMail({
                to: to,
                subject: subject,
                html: htmlBody,
                attachments: attachements,
            });

            const log = new LogEntity("Email Sent", LogSeverityLevel.low);
            this.logRepository.saveLog(log);

            return true;
        } catch (error) {
            const log = new LogEntity("Email not  Sent", LogSeverityLevel.high);
            this.logRepository.saveLog(log);
            return false;
        }
    }

    async sendEmailWithFileSystemLogs(to: string | string[]) {
        const subject = "Logs del servidor";
        const htmlBody = `
        <h3>Logs del sistema - NOC</h3>
            <p>Resumen de los logs del sistema</p>
            <P>VER LOGS ADJUNTOS</P>
        `;

        const attachements: Attachement[] = [
            {
                filename: "logs-all.log",
                path: "./logs/logs-all.log",
            },
        ];

        return this.sendEmail({
            to,
            subject,
            attachements,
            htmlBody,
        });
    }
}
