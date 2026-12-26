import path from 'path'
import { fileURLToPath } from 'url'
import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { sqliteAdapter } from '@payloadcms/db-sqlite'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Posts } from './collections/Posts'
import { Gallery } from './collections/Gallery'
import { Events } from './collections/Events'
import { Leads } from './collections/Leads'
import { Products } from './collections/Products'
import { SiteSettings } from './globals/SiteSettings'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

const connectionString =
  process.env.DATABASE_URI ||
  process.env.POSTGRES_URL ||
  process.env.POSTGRES_PRISMA_URL ||
  process.env.DATABASE_URL

const sqlitePath =
  process.env.SQLITE_URL ||
  (process.env.VERCEL ? 'file:/tmp/payload.db' : 'file:./payload.db')

import { migrations } from './migrations'

export default buildConfig({
  admin: {
    user: Users.slug,
    theme: 'light',
    importMap: {
      baseDir: path.resolve(dirname),
    },
    components: {
      beforeDashboard: ['/components/admin/BlanxerDashboard#BlanxerDashboard'],
      beforeLogin: ['/components/admin/AdminOtpLogin#AdminOtpLogin'],
    },
  },
  collections: [Users, Media, Posts, Gallery, Events, Leads, Products],
  globals: [SiteSettings],
  editor: lexicalEditor(),
  // Native sharp cannot load in Cloudflare Workers workerd; omit so uploads pass through.
  plugins: [
    vercelBlobStorage({
      enabled: Boolean(process.env.BLOB_READ_WRITE_TOKEN),
      collections: {
        media: true,
      },
      token: process.env.BLOB_READ_WRITE_TOKEN,
      clientUploads: true,
    }),
  ],
  secret: (() => {
    const s = process.env.PAYLOAD_SECRET?.trim()
    if (s && s.length >= 16) return s
    if (process.env.NODE_ENV === 'production') {
      throw new Error('PAYLOAD_SECRET environment variable must be configured in production.')
    }
    return 'dev-only-ephemeral-lokesh-rohilla-secret-key'
  })(),
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  debug: process.env.NODE_ENV !== 'production',
  db: connectionString
    ? postgresAdapter({
        pool: {
          connectionString,
        },
        prodMigrations: migrations,
      })
    : sqliteAdapter({
        client: {
          url: sqlitePath,
        },
        push: true,
      }),
})
