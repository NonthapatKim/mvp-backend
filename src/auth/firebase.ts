import * as admin from 'firebase-admin';
import serviceAccount from '../../firebase-service-account.json';
import { ServiceAccount } from 'firebase-admin';

const serviceAccountTyped = serviceAccount as unknown as ServiceAccount;

admin.initializeApp({
  credential: admin.credential.cert(serviceAccountTyped),
});

export default admin;
