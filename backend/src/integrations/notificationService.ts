import nodemailer from 'nodemailer';
import { env } from '../config/env';
import { AuditLog, Notification } from '../models';
import { emitSocket } from '../sockets/socketManager';

export function getEmailProviderStatus(): string {
  return env.smtpHost ? 'CONFIGURED' : 'NOT_CONFIGURED';
}

export async function sendEmailIfConfigured(to: string, subject: string, text: string) {
  if (!env.smtpHost || !env.smtpUser) return { delivered: false, status: 'NOT_CONFIGURED' };
  const transporter = nodemailer.createTransport({ host: env.smtpHost, port: env.smtpPort, auth: { user: env.smtpUser, pass: env.smtpPass } });
  await transporter.sendMail({ from: env.smtpUser, to, subject, text });
  return { delivered: true, status: 'DELIVERED' };
}

export async function notifyUser(input: { userId: string; farmerRoomId?: string; title: string; message: string; eventType?: string }) {
  const n = await Notification.create({
    userId: input.userId,
    title: input.title,
    message: input.message,
    eventType: input.eventType || 'AGRI_ALERT',
  });
  if (input.farmerRoomId) emitSocket(`farmer:${input.farmerRoomId}`, 'notification:new', n);
  return n;
}

export async function recordAudit(input: { organizationId?: string; actorId?: string; actorRole?: string; action: string; entityType: string; entityId?: string; details?: string }) {
  return AuditLog.create(input);
}
