import { quote } from 'shell-quote';

// Builds the mongodump command an admin can copy for a database backup.
export function backupCommand(dbName, outDir) {
  return quote(['mongodump', '--db', dbName, '--out', outDir]);
}
